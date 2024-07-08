"use client";

import { Button } from "../ui/button";
import { Navbar } from "./navbar";

export const Header = () => (
  <header className="max-w-10/12 fixed left-0 top-0 z-40 mx-auto flex w-full items-center justify-between gap-4 p-4">
    <p>Logo</p>
    <Navbar />
    <div className="flex items-center justify-end gap-4">
      <Button variant="ghost">Sign in</Button>
      <Button>Sign up</Button>
    </div>
  </header>
);
