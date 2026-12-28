import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { cookies } from "next/headers";
import { AppHeader } from "@/components/AppHeader";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Watermark } from "@/components/Watermark";
import { dictionaries, dirOf, LANG_COOKIE, toLang } from "@/lib/i18n";
import "./globals.css";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
});

const currentLang = async () => toLang((await cookies()).get(LANG_COOKIE)?.value);

export async function generateMetadata(): Promise<Metadata> {
  return { title: dictionaries[await currentLang()].siteName };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await currentLang();
  return (
    <html lang={lang} dir={dirOf(lang)} className={plex.variable}>
      <body>
        <LanguageProvider initialLang={lang}>
          <AppHeader />
          <main id="main">{children}</main>
          <Watermark />
        </LanguageProvider>
      </body>
    </html>
  );
}
