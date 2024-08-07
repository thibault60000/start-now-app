import Link from "next/link";
import { Book, LayoutDashboard, ShoppingBasket, ShoppingCart } from "lucide-react";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { subscriptions, db } from "@/db/schema";
import { Logo } from "../logo";
import { SidebarNav } from "./sidebar-nav";
import { UserMenu } from "./user-menu";

export async function Sidebar() {
  const session = await auth();
  const userId = String(session?.user?.id);

  const subscription = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.userId, userId));

  return (
    <aside className="bg-surface-100/70 m-5 mr-0 flex flex-col gap-6 rounded-2xl px-3 pb-3 pt-5">
      {/* Logo */}
      <div className="ml-4 flex size-10 items-center text-primary">
        <Link href="/dashboard">
          <Logo />
        </Link>
      </div>

      {/* Dashboard */}
      <SidebarNav aria-label="Primary navigation">
        <SidebarNav.Item icon={<LayoutDashboard />} href="/dashboard">
          Dashboard
        </SidebarNav.Item>

        {/* Subscriptions */}
      
          <SidebarNav aria-label="Secondary navigation">
            <SidebarNav.Item
              icon={<ShoppingCart />}
              href="/dashboard/subscription"
            >
              Subscriptions
            </SidebarNav.Item>
          </SidebarNav>

         {/* Products */}
      
         <SidebarNav aria-label="Secondary navigation">
            <SidebarNav.Item
              icon={<ShoppingBasket />}
              href="/dashboard/product"
            >
              Products
            </SidebarNav.Item>
          </SidebarNav>
       

        {/* Documentation */}

        <SidebarNav aria-label="Third navigation">
          <SidebarNav.Item icon={<Book />} href="/dashboard/documentation">
            Documentation
          </SidebarNav.Item>
        </SidebarNav>
      </SidebarNav>

      <div className="mt-auto flex flex-col justify-stretch gap-3">
        <UserMenu user={session?.user} />
      </div>
    </aside>
  );
}
