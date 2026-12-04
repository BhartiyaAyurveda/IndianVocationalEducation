import { PortalShell } from "@/components/portal/PortalShell";

export default function CollegePanelLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell area="college">{children}</PortalShell>;
}
