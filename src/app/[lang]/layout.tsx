import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/config/site";
import { dictionaries } from "@/content/ui";
import { isLang, locales } from "@/lib/i18n";
import { getProfile } from "@/lib/data";
import { themeScript } from "@/lib/theme";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };
export const viewport: Viewport = { themeColor: "#0B1020" };
export const revalidate = 300;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionaries[lang];
  const profile = await getProfile();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">{t.skip}</a>
        <Header lang={lang} t={t} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer t={t} profile={profile} />
      </body>
    </html>
  );
}
