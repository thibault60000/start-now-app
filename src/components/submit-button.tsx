"use client";

import { type ComponentProps, type ElementRef, forwardRef } from "react";
import { useFormStatus } from "react-dom";
import { ButtonLoading } from "./ui/loader";
import { Button } from "./ui/button";

type ButtonElement = ElementRef<typeof Button>;
type ButtonProps = ComponentProps<typeof Button>;

export const SubmitButton = forwardRef<ButtonElement, ButtonProps>(
  (props, ref) => {
    const { pending } = useFormStatus();

    return pending ? (
      <ButtonLoading variant="ghost" />
    ) : (
      <Button {...props} ref={ref} disabled={pending || props.disabled}>
        {props.children}
      </Button>
    );
  },
);
