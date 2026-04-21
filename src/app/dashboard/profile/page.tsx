import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ProfileForm } from "@/components/ProfileForm";

export default async function ProfilePage() {
  const user = await requireUser();
  const profile = await prisma.businessProfile.findUnique({ where: { userId: user.id } });

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-accent">
        <span className="h-1.5 w-1.5 bg-accent" />
        Business profile · input
      </div>
      <h1 className="mt-3 text-balance text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink-50">
        Teach the agents about your business.
      </h1>
      <p className="mt-4 max-w-2xl text-ink-300">
        Fill this in once. Every agent will know your business instantly — no more re-explaining
        yourself in each chat. The more specific, the sharper the advice.
      </p>

      <ProfileForm
        initial={{
          businessName: profile?.businessName ?? "",
          oneLiner: profile?.oneLiner ?? "",
          whatYouSell: profile?.whatYouSell ?? "",
          idealClient: profile?.idealClient ?? "",
          stage: profile?.stage ?? "",
          monthlyRevenue: profile?.monthlyRevenue ?? "",
          positioning: profile?.positioning ?? "",
          topChallenges: profile?.topChallenges ?? "",
          goals90Days: profile?.goals90Days ?? "",
          additionalContext: profile?.additionalContext ?? "",
        }}
      />
    </div>
  );
}
