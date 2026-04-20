import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ProfileForm } from "@/components/ProfileForm";

export default async function ProfilePage() {
  const user = await requireUser();
  const profile = await prisma.businessProfile.findUnique({ where: { userId: user.id } });

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-sm uppercase tracking-widest text-accent">Business profile</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
        Teach the agents about your business.
      </h1>
      <p className="mt-3 text-ink-300">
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
