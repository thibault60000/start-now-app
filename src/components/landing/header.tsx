"use client";

import { useAuthDrawer } from "@/app/hooks/use-auth-drawer";
import { SignIn } from "../auth/sign-in";
import { Logo } from "../logo";
import { Navbar } from "./navbar";

export const Header = () => {
  const { isOpen, openDrawer, closeDrawer } = useAuthDrawer();

  return (
    <header className="max-w-10/12 fixed left-0 top-0 z-40 mx-auto flex w-full items-center justify-between gap-4 bg-white p-4">
      <Logo />
      <div className="hidden lg:block">
        <Navbar />
      </div>
      <div className="flex items-center justify-end gap-4">
        <SignIn
          isOpen={isOpen}
          onOpen={openDrawer}
          onClose={closeDrawer}
          type="sign-in"
        />
      </div>
    </header>
  );
};
