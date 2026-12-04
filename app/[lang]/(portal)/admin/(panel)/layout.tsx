import { PortalShell } from "@/components/portal/PortalShell";

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell area="admin">{children}</PortalShell>;
}
