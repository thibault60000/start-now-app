import { getUserOrder } from "@/lib/lemonsqueezy";
import { type NewOrder } from "@/db/schema";
import { Order } from "./order";

export async function Orders() {
  const userOrder: NewOrder | null = await getUserOrder();

  if (!userOrder) {
    return null;
  }

  const hasValidOrder =
    userOrder.status !== "unpaid" && userOrder.status !== "cancelled";

  if (!hasValidOrder) {
    return null;
  }

  return (
    <div>
      <h2 className='after:bg-surface-100 flex items-center after:ml-5 after:h-px after:grow after:content-[""]'>
        Orders
      </h2>

      <div className="mb-5 mt-3 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        <Order order={userOrder} />
      </div>
    </div>
  );
}
