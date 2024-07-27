import { DashboardContent } from "@/components/dashboard/content";
import { ButtonLoading } from "@/components/ui/loader";

export default function LoadingComponent() {
  return (
    <DashboardContent className="flex h-lvh items-center justify-center">
      <ButtonLoading />
    </DashboardContent>
  );
}
