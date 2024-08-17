"use client";

import { useState } from "react";
import { toast } from "sonner";
import { setupWebhook } from "@/lib/lemonsqueezy";
import { ButtonLoading } from "../ui/loader";
import { Button } from "../ui/button";
import { Webhook } from "lucide-react";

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
    <Webhook />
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
      <Webhook />
      Setup Webhook
    </Button>
  );
}
