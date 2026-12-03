import "animate.css";
import "./globals.css";
import { Bebas_Neue, Heebo, Noto_Sans_Arabic, Plus_Jakarta_Sans, Ubuntu } from "next/font/google";
import SystemLayer from "@/components/system/SystemLayer";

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
  maximumScale: 1,
  userScalable: false,
};

export const metadata = {
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: any) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
        <SystemLayer />
      </body>
    </html>
  );
}
