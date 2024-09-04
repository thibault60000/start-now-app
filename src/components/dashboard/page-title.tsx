import { forwardRef, type ReactNode, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const PageTitle = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & {
    action?: ReactNode;
    subtitle?: ReactNode;
  }
>((props, ref) => {
  const { action, children, className, ...otherProps } = props;

  if (!children) return null;

  return (
    <header
      ref={ref}
      className={cn("mb-8 min-h-10", className)}
      {...otherProps}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-orange-500">{children}</h1>
        {action}
      </div>

      {props.subtitle && (
        <p className="text-surface-500 text-lg font-medium">{props.subtitle}</p>
      )}
    </header>
  );
});
