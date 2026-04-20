import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getAgentBySlug } from "@/lib/agents";
import { loadAgentSystemPrompt } from "@/lib/agents/load-prompt";
import { canSendMessage } from "@/lib/rate-limit";
import { buildUserContextBlock } from "@/lib/context";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ChatSchema = z.object({
  conversationId: z.string().optional(),
  message: z.string().min(1).max(8000),
});

const MAX_HISTORY_MESSAGES = 30;
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

export async function POST(
  request: Request,
  { params }: { params: { slug: string } },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const agent = getAgentBySlug(params.slug);
  if (!agent) return NextResponse.json({ error: "Unknown agent" }, { status: 404 });

  const body = await request.json().catch(() => null);
  const parsed = ChatSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const { allowed, usage } = await canSendMessage(user.id, user.isPro);
  if (!allowed) {
    return NextResponse.json(
      {
        error: user.isPro
          ? `You've reached your monthly limit of ${usage.limit} messages. Resets on ${usage.periodEnd.toDateString()}.`
          : "Free accounts can't chat with agents. Upgrade to Pro to unlock.",
        usage,
      },
      { status: 429 },
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "Server missing ANTHROPIC_API_KEY." }, { status: 500 });

  let conversation = parsed.data.conversationId
    ? await prisma.conversation.findFirst({
        where: { id: parsed.data.conversationId, userId: user.id, agentSlug: agent.slug },
      })
    : null;

  if (!conversation) {
    conversation = await prisma.conversation.create({
      data: {
        userId: user.id,
        agentSlug: agent.slug,
        title: parsed.data.message.slice(0, 80),
      },
    });
  }

  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      userId: user.id,
      role: "user",
      content: parsed.data.message,
    },
  });

  const history = await prisma.message.findMany({
    where: { conversationId: conversation.id },
    orderBy: { createdAt: "asc" },
    take: MAX_HISTORY_MESSAGES,
  });

  const [basePrompt, contextBlock] = await Promise.all([
    loadAgentSystemPrompt(agent),
    buildUserContextBlock(user.id, agent.slug),
  ]);

  const systemPrompt = contextBlock
    ? `${basePrompt}\n\n---\n\n${contextBlock}`
    : basePrompt;

  const anthropic = new Anthropic({ apiKey });

  const apiMessages = history.map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  const encoder = new TextEncoder();
  const convId = conversation.id;
  let fullReply = "";

  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));

      send({ type: "start", conversationId: convId });

      try {
        const response = await anthropic.messages.stream({
          model: MODEL,
          max_tokens: 2048,
          system: systemPrompt,
          messages: apiMessages,
        });

        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            fullReply += event.delta.text;
            send({ type: "delta", text: event.delta.text });
          }
        }

        await prisma.message.create({
          data: {
            conversationId: convId,
            userId: user.id,
            role: "assistant",
            content: fullReply,
          },
        });

        send({ type: "done" });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        send({ type: "error", message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

export async function GET(
  request: Request,
  { params }: { params: { slug: string } },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const agent = getAgentBySlug(params.slug);
  if (!agent) return NextResponse.json({ error: "Unknown agent" }, { status: 404 });

  const url = new URL(request.url);
  const conversationId = url.searchParams.get("conversationId");

  if (conversationId) {
    const conversation = await prisma.conversation.findFirst({
      where: { id: conversationId, userId: user.id, agentSlug: agent.slug },
      include: { messages: { orderBy: { createdAt: "asc" } } },
    });
    if (!conversation) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ conversation });
  }

  const conversations = await prisma.conversation.findMany({
    where: { userId: user.id, agentSlug: agent.slug },
    orderBy: { updatedAt: "desc" },
    take: 20,
  });
  return NextResponse.json({ conversations });
}
