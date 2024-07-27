import { ReloadIcon } from "@radix-ui/react-icons";

import { Button } from "@/components/ui/button";

export interface ButtonLoadingProps {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | null
    | undefined;
  disabled?: boolean;
}
export function ButtonLoading(props: ButtonLoadingProps) {
  const { variant = "default" } = props;
  return (
    <Button disabled variant={variant} {...props}>
      <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
      Please wait
    </Button>
  );
}
