"use client";

import { useState } from "react";
import { toast } from "sonner";
import { setupWebhook } from "@/lib/lemonsqueezy";
import { ButtonLoading } from "../ui/loader";
import { Button } from "../ui/button";

export function SetupWebhookButton({
  disabled = false,
}: {
  disabled?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const [activated, setActivated] = useState(false);

  const beforeElement = loading ? (
    <ButtonLoading />
  ) : (
    // Webhook icon
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="lucide lucide-webhook"
    >
      <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
      <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
      <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
    </svg>
  );

  return !activated && !disabled ? (
    beforeElement
  ) : (
    <Button
      disabled={disabled || loading || activated}
      onClick={async () => {
        setLoading(true);
        try {
          await setupWebhook();
          toast.success("Webhook set up successfully.");
        } catch (error) {
          console.error(error);
          toast("Error setting up a webhook.", {
            description:
              "Please check the server console for more information.",
          });
        } finally {
          setActivated(true);
          setLoading(false);
        }
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      Setup Webhook
    </Button>
  );
}
