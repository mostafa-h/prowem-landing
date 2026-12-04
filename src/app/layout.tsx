import "animate.css";
import "./globals.css";
import { Bebas_Neue, Heebo, Noto_Sans_Arabic, Plus_Jakarta_Sans, Ubuntu } from "next/font/google";
import SystemLayer from "@/components/system/SystemLayer";
import { headers } from "next/headers";
import { LOCALE_HEADER, RTL_LOCALES } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

// fonts of the design system, exposed as css variables (see globals.css @theme)
// titles
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-bebas-neue",
});
// subtitles, body text and buttons
const ubuntu = Ubuntu({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-ubuntu",
});
// text beside icons
const heebo = Heebo({
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-heebo",
});
// menu and links
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-plus-jakarta-sans",
});
// arabic text (only used on /ar, so it is not preloaded on every page)
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  display: "swap",
  preload: false,
  variable: "--ff-noto-sans-arabic",
});

const fontVariables = [
  bebasNeue.variable,
  ubuntu.variable,
  heebo.variable,
  plusJakartaSans.variable,
  notoSansArabic.variable,
].join(" ");

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// defaults for every page; the landing pages set their own title, description, canonical url,
// language versions and social previews (src/app/[locale]/layout.tsx). metadataBase turns the
// relative urls there into absolute ones.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Prowem",
};

export default async function RootLayout({ children }: any) {
  // language and direction of the whole document: the locale of the url, passed on by
  // src/proxy.ts (en for /dashboard, the 404 page, ...)
  const locale = (await headers()).get(LOCALE_HEADER) || "en";
  const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className={fontVariables}>
      <body>
        {children}
        <SystemLayer />
      </body>
    </html>
  );
}
