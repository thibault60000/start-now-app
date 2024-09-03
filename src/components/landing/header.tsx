"use client";

import { AuthDrawer } from "../auth/auth-drawer";
import { Logo } from "../logo";
import { Navbar } from "./navbar";

export const Header = () => (
  <header className="max-w-10/12 fixed left-0 top-0 z-40 mx-auto flex w-full items-center justify-between gap-4 bg-white p-4">
    <Logo />
    <div className="hidden lg:block">
      <Navbar />
    </div>
    <div className="flex items-center justify-end gap-4">
      <AuthDrawer type="sign-in" />
      <AuthDrawer type="sign-up" />
    </div>
  </header>
);
