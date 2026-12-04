import type { Metadata } from "next";
import { StudentLookup } from "@/components/documents/StudentLookup";
import { PageHero } from "@/components/PageHero";
import { getLang } from "@/i18n";
import { portalDictionaries } from "@/i18n/portal";

export async function generateMetadata(): Promise<Metadata> {
  const t = portalDictionaries[await getLang()].lookup;
  return { title: t.admitTitle, description: t.admitIntro };
}

export default async function Page() {
  const lang = await getLang();
  const t = portalDictionaries[lang].lookup;
  return (
    <>
      <div className="print:hidden">
        <PageHero title={t.admitTitle} intro={t.admitIntro} />
      </div>
      <StudentLookup kind="admit-card" lang={lang} />
    </>
  );
}
