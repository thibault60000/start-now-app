import Link from "next/link";
import {
  Book,
  LayoutDashboard,
  ListCheck,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db, orders } from "@/db/schema";
import { Logo } from "../logo";
import { SidebarNav } from "./sidebar-nav";
import { UserMenu } from "./user-menu";

export async function Sidebar() {
  const session = await auth();
  const userId = String(session?.user?.id);

  const order = await db.select().from(orders).where(eq(orders.userId, userId));

  const hasOrder = order.length > 0;

  return (
    <aside className="bg-surface-100/70  flex flex-col gap-6 border-r border-gray-200 px-3 py-10 shadow-xl">
      {/* Logo */}
      <div className="mb-3 ml-4 flex size-10 items-center text-primary">
        <Link href="/dashboard">
          <Logo />
        </Link>
      </div>

      {/* Dashboard */}
      <SidebarNav>
        <SidebarNav.Item icon={<LayoutDashboard />} href="/dashboard">
          Dashboard
        </SidebarNav.Item>

        {/* Subscriptions */}

        <SidebarNav.Item icon={<ShoppingCart />} href="/dashboard/subscription">
          Subscriptions
        </SidebarNav.Item>

        {/* Products and Orders */}
        {hasOrder ? (
          <SidebarNav.Item icon={<ListCheck />} href="/dashboard/order">
            Orders
          </SidebarNav.Item>
        ) : (
          <SidebarNav.Item icon={<ShoppingBasket />} href="/dashboard/product">
            Products
          </SidebarNav.Item>
        )}

        {/* Documentation */}

        <SidebarNav.Item icon={<Book />} href="/dashboard/documentation">
          Documentation
        </SidebarNav.Item>
      </SidebarNav>

      <div className="mt-auto flex flex-col justify-stretch gap-3 rounded-xl border border-gray-400 bg-gray-200">
        <UserMenu user={session?.user} />
      </div>
    </aside>
  );
}
