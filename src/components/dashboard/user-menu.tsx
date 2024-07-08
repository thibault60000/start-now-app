"use client";

import { type User } from "next-auth";
import { useState } from "react";
import { logout } from "@/lib/auth";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { ButtonLoading } from "../ui/loader";

export function UserMenu(props: { user?: User }) {
  const { user } = props;
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="group flex w-full items-center justify-between gap-3 rounded-md px-4 py-2 text-surface-700 transition-colors hover:bg-surface-700/5 hover:text-surface-900 focus:outline-none focus-visible:bg-surface-900/5 focus-visible:text-surface-900 disabled:pointer-events-none"
        disabled={loading}
      >
        <>
          {loading ? (
            <div className="flex size-8 items-center justify-center rounded-full bg-surface-200/50">
              <ButtonLoading />
            </div>
          ) : (
            <Avatar className="group-disabled:opacity-50">
              <AvatarImage src={user.image ?? undefined} alt="@shadcn" />
              <AvatarFallback>{user.name ?? undefined}</AvatarFallback>
            </Avatar>
          )}

          <div className="text-start leading-5 group-disabled:opacity-50">
            <div className="max-w-[130px] truncate font-medium">
              {user.name}
            </div>
          </div>

          {/* More Vertical icon */}
          <svg
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="8 18 12 22 16 18" />
            <polyline points="8 6 12 2 16 6" />
            <line x1="12" x2="12" y1="2" y2="22" />
          </svg>
        </>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="min-w-[226px]">
        <DropdownMenuItem
          onClick={async () => {
            setLoading(true);
            await logout();
          }}
        >
          <>
            <span>Sign out</span>
            {/* Chevron right icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
