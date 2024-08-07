import { Suspense } from "react";

import { DashboardContent } from "@/components/dashboard/content";

/* Skeletons */
import { PlansSkeleton } from "@/components/dashboard/skeletons/plans";
import { CardSkeleton } from "@/components/dashboard/skeletons/card";
import { ProductsSkeleton } from "@/components/dashboard/skeletons/products";

/* Items */
import { Products } from "@/components/dashboard/lemonsqueezy/products/products";
import { Plans } from "@/components/dashboard/lemonsqueezy/plans/plans";
import { Subscriptions } from "@/components/dashboard/lemonsqueezy/subscription/subscriptions";

export const dynamic = "force-dynamic";

export default async function SubscriptionPage() {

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
