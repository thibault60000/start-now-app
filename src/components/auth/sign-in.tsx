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

export function SignIn({
  isOpen = false,
  onOpen,
  onClose,
}: {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  type: "sign-in" | "sign-up";
}) {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return (
      <Dialog
        open={isOpen}
        onOpenChange={() => {
          if (isOpen) {
            onClose();
          }
        }}
      >
        {/* Trigger  */}
        <DialogTrigger asChild>
          <Button onClick={onOpen} variant={"outline"}>
            Sign in
          </Button>
        </DialogTrigger>

        {/* Content */}
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            {/* Title */}
            <DialogTitle>Sign In</DialogTitle>
            {/* Description */}
            <DialogDescription>
              Sign In to your account to continue.
            </DialogDescription>
          </DialogHeader>

          {/* Form */}
          <SignInForm label="Sign In" />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer
      open={isOpen}
      onOpenChange={() => {
        if (isOpen) {
          onClose();
        }
      }}
    >
      {/* Trigger */}
      <DrawerTrigger asChild>
        <Button variant="outline">Sign In</Button>
      </DrawerTrigger>

      {/* Content */}
      <DrawerContent>
        <DrawerHeader className="text-left">
          {/* Title */}
          <DrawerTitle>Sign in</DrawerTitle>

          {/* Description */}
          <DrawerDescription>
            Sign in to your account to continue.
          </DrawerDescription>
        </DrawerHeader>
        {/* Form */}
        <SignInForm label="Sign in" />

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
    <div className="my-10 flex flex-col items-start gap-2 pl-4 sm:my-3 sm:flex-row sm:gap-4 md:flex-col md:gap-2">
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

      {/* Facebook */}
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
    </div>
  );
}
