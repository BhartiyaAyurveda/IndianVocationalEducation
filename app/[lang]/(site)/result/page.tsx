import type { Metadata } from "next";
import { StudentLookup } from "@/components/documents/StudentLookup";
import { PageHero } from "@/components/PageHero";
import { getLang } from "@/i18n";
import { portalDictionaries } from "@/i18n/portal";

export async function generateMetadata(): Promise<Metadata> {
  const t = portalDictionaries[await getLang()].lookup;
  return { title: t.resultTitle, description: t.resultIntro };
}

export default async function Page() {
  const lang = await getLang();
  const t = portalDictionaries[lang].lookup;
  return (
    <>
      <div className="print:hidden">
        <PageHero title={t.resultTitle} intro={t.resultIntro} />
      </div>
      <StudentLookup kind="result" lang={lang} />
    </>
  );
}
