import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { loginGithub, loginGoogle, loginFacebook } from "@/lib/auth";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMediaQuery } from "@/app/hooks/use-media-query";
import { SubmitButton } from "../submit-button";
import { GithubIcon } from "../icons/github";
import { FacebookIcon } from "../icons/facebook";
import { GoogleIcon } from "../icons/google";

export function AuthDrawer({
  type = "sign-in",
  button,
}: {
  type: "sign-in" | "sign-up";
  button?: ReactNode
}) {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const label: string = type === "sign-in" ? "Sign in" : "Sign Up";

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        {/* Trigger  */}
        <DialogTrigger asChild>
         { button ? button : <Button variant={type === "sign-in" ? "outline" : "default"}>
            {label}
          </Button>}
        </DialogTrigger>

        {/* Content */}
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            {/* Title */}
            <DialogTitle>{label}</DialogTitle>
            {/* Description */}
            <DialogDescription>
              {label} to your account to continue.
            </DialogDescription>
          </DialogHeader>

          {/* Form */}
          <SignInForm label={label} />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      {/* Trigger */}
      <DrawerTrigger asChild>
      { button ? button :  <Button variant={type === "sign-in" ? "outline" : "default"}>
          {label}
        </Button>}
      </DrawerTrigger>

      {/* Content */}
      <DrawerContent>
        <DrawerHeader className="text-left">
          {/* Title */}
          <DrawerTitle>{label}</DrawerTitle>

          {/* Description */}
          <DrawerDescription>
            {label} to your account to continue.
          </DrawerDescription>
        </DrawerHeader>
        {/* Form */}
        <SignInForm label={label} />

        {/* Footer */}
        <DrawerFooter className="pt-2">
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function SignInForm({ label = "Sign in" }: { label: string }) {
  return (
    <>
      {/* Github */}
      <form
        action={async () => {
          await loginGithub();
        }}
      >
        <SubmitButton>
          <GithubIcon className="mr-2 h-full" /> {label} with GitHub
        </SubmitButton>
      </form>

      {/* Google */}
      <form
        action={async () => {
          await loginGoogle();
        }}
      >
        <SubmitButton>
          <GoogleIcon />
          {label} with Google
        </SubmitButton>
      </form>

      {/* FB */}
      <form
        action={async () => {
          await loginFacebook();
        }}
      >
        <SubmitButton className="flex items-center gap-2">
          <FacebookIcon />
          {label} with Facebook
        </SubmitButton>
      </form>
    </>
  );
}
