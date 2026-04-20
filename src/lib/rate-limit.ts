import { prisma } from "./db";

export type UsageInfo = {
  used: number;
  limit: number;
  isPro: boolean;
  periodStart: Date;
  periodEnd: Date;
};

function currentPeriodBounds(): { start: Date; end: Date } {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return { start, end };
}

function getLimit(isPro: boolean): number {
  const pro = parseInt(process.env.PRO_MONTHLY_MESSAGE_LIMIT ?? "100", 10);
  const free = parseInt(process.env.FREE_MONTHLY_MESSAGE_LIMIT ?? "5", 10);
  return isPro ? pro : free;
}

export async function getUsage(userId: string, isPro: boolean): Promise<UsageInfo> {
  const { start, end } = currentPeriodBounds();
  const used = await prisma.message.count({
    where: {
      userId,
      role: "user",
      createdAt: { gte: start, lt: end },
    },
  });
  return {
    used,
    limit: getLimit(isPro),
    isPro,
    periodStart: start,
    periodEnd: end,
  };
}

export async function canSendMessage(userId: string, isPro: boolean): Promise<{ allowed: boolean; usage: UsageInfo }> {
  const usage = await getUsage(userId, isPro);
  return { allowed: usage.used < usage.limit, usage };
}
