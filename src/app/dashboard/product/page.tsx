import { Suspense } from "react";
import { DashboardContent } from "@/components/dashboard/content";
import { ProductsSkeleton } from "@/components/dashboard/skeletons/products";
import { Products } from "@/components/dashboard/lemonsqueezy/products/products";

export const dynamic = "force-dynamic";

export default function ProductPage() {
  return (
    <DashboardContent title="Product" subtitle="View and manage your product.">
      <div>
        <Suspense fallback={<ProductsSkeleton />}>
          <Products />
        </Suspense>
      </div>
    </DashboardContent>
  );
}
