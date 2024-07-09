"use client";

import { Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import { AuthDrawer } from "../auth/auth-drawer";
import { Navbar } from "./navbar";



export const Header = () => (
  <header className="max-w-10/12 fixed left-0 top-0 z-40 mx-auto flex w-full items-center justify-between gap-4 p-4">
    <h1
      className={cn("flex items-center gap-2 text-xl font-orbitron")}
    >
      <Rocket className="text-orange-500" strokeWidth={2} />{" "}
      <span>
        Start <strong> Now </strong>
      </span>
    </h1>
    <Navbar />
    <div className="flex items-center justify-end gap-4">
      <AuthDrawer type='sign-in' />
      <AuthDrawer type='sign-up' />
    </div>
  </header>
);
