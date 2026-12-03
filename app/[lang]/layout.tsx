import type { Metadata } from "next";
import { Inter, Merriweather, Noto_Sans_Devanagari } from "next/font/google";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { TopBar } from "@/components/TopBar";
import { getDictionary, getLang } from "@/i18n";
import { locales } from "@/i18n/config";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["700", "900"],
});

// Also the fallback for Hindi text in the sans and serif stacks (see globals.css), so it needs body weights too.
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "900"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    title: { default: t.meta.title, template: `%s | IVEC` },
    description: t.meta.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLang();
  const t = await getDictionary();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${merriweather.variable} ${devanagari.variable} antialiased`}
    >
      <body className="min-h-full font-sans">
        <TopBar lang={lang} t={t.topBar} />
        <SiteHeader />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
