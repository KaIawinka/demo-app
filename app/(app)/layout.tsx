import { ListChecks, Settings } from "lucide-react";
import { AppShell } from "@/components/app/app-shell";
import { Toaster } from "@/components/ui/toast";

// EXAMPLE CONTENT
const links = [
  { label: "Заказы", href: "/", icon: <ListChecks /> },
  { label: "Настройки", href: "/settings", icon: <Settings /> },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppShell links={links}>{children}</AppShell>
      <Toaster />
    </>
  );
}
