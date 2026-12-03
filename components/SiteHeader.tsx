import { getDictionary, getLang } from "@/i18n";
import { Header } from "./Header";
import { Navbar } from "./Navbar";

/** Logo header + navbar, stuck to the top of the screen together at full size. */
export async function SiteHeader() {
  const t = await getDictionary();
  const lang = await getLang();
  return (
    <div className="sticky top-0 z-50 shadow-md">
      <Header />
      <Navbar lang={lang} t={t.nav} />
    </div>
  );
}
