import { Suspense } from "react";
import { Plans } from "@/components/dashboard/subscription/plans/plans";
import { Subscriptions } from "@/components/dashboard/subscription/subscription/subscriptions";
import { DashboardContent } from "@/components/dashboard/content";
import { PlansSkeleton } from "@/components/dashboard/skeletons/plans";
import { CardSkeleton } from "@/components/dashboard/skeletons/card";

export const dynamic = "force-dynamic";

export default function SubscriptionPage() {
  return (
    <DashboardContent
      title="Subscription"
      subtitle="View and manage your Subscriptions."
    >
      <div>
        <Suspense fallback={<CardSkeleton className="h-[106px]" />}>
          <Subscriptions />
        </Suspense>

        <Suspense fallback={<PlansSkeleton />}>
          <Plans />
        </Suspense>
      </div>
    </DashboardContent>
  );
}
