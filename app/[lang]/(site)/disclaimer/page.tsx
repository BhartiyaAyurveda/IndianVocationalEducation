import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const generateMetadata = () => legalMetadata("disclaimer");

export default function DisclaimerPage() {
  return <LegalPage page="disclaimer" />;
}
