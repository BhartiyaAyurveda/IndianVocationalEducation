import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { TopBar } from "@/components/TopBar";
import { getDictionary, getLang } from "@/i18n";

/** Public website chrome: top bar, logo header + navbar, footer. The portals (admin, college) use their own. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const t = await getDictionary();
  return (
    <>
      <TopBar lang={lang} t={t.topBar} />
      <SiteHeader />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
