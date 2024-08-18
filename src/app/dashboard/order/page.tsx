import { Suspense } from "react";
import { DashboardContent } from "@/components/dashboard/content";
import { ProductsSkeleton } from "@/components/dashboard/skeletons/products";
import { Orders } from "@/components/dashboard/lemonsqueezy/orders/orders";

export const dynamic = "force-dynamic";

export default function OrderPage() {
  return (
    <DashboardContent title="Order" subtitle="View and manage your order.">
      <div>
        <Suspense fallback={<ProductsSkeleton />}>
          <Orders />
        </Suspense>
      </div>
    </DashboardContent>
  );
}
