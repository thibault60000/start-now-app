import { Suspense } from "react";

import { DashboardContent } from "@/components/dashboard/content";

/* Skeletons */
import { ProductsSkeleton } from "@/components/dashboard/skeletons/products";

/* Items */
import { Products } from "@/components/dashboard/lemonsqueezy/products/products";

export const dynamic = "force-dynamic";

export default async function SubscriptionPage() {

  return (
    <DashboardContent
      title="Product"
      subtitle="View and manage your product."
    >
      <div>
        <Suspense fallback={<ProductsSkeleton />}>
          <Products />
        </Suspense>
      </div>
    </DashboardContent>
  );
}
