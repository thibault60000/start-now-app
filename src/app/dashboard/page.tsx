import { auth } from "@/auth";
import { DashboardContent } from "@/components/dashboard/content";
import { SetupWebhookBlock } from "@/components/dashboard/setup-webhook-block";
import { UserProfile } from "@/components/dashboard/user-profile";
import { hasWebhook } from "@/lib/lemonsqueezy";

export const dynamic = "force-dynamic";

export default async function Page() {
  const hasWh = Boolean(await hasWebhook());
  const session = await auth();

  const user = session?.user;
  return (
    <DashboardContent title="Dashboard">
      <h2 className="text-surface-700 text-2xl font-semibold">
        Welcome to your personal space
      </h2>

      {user && <UserProfile />}

      {!hasWh && <SetupWebhookBlock />}
    </DashboardContent>
  );
}
