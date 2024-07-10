"use client";

import { type ReactNode, useEffect } from "react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

export function LemonSqueezyModalLink({
  href,
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    window.createLemonSqueezy();
  }, []);

  return (
    <DropdownMenuItem
      onClick={() => {
        if (href) {
          window.LemonSqueezy.Url.Open(href);
        } else {
          throw new Error(
            "href provided for the Lemon Squeezy modal is not valid.",
          );
        }
      }}
    >
      {children}
    </DropdownMenuItem>
  );
}
