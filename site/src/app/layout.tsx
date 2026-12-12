import type { Metadata, Viewport } from "next";
import {
  Anton,
  DM_Serif_Display,
  Lora,
  Montserrat_Alternates,
  Quicksand,
  Rock_Salt,
  Space_Grotesk,
} from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

/* Seven typefaces, each with one job (see globals.css @theme):
   poster: Anton (giant headlines)      display: DM Serif Display (elegant italics)
   scrawl: Rock Salt (handwritten notes) brand: Montserrat Alternates (signature)
   serif: Lora (long-form text)          sans: Space Grotesk (UI and body)
   soft: Quicksand (tiny labels) */

const poster = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });

const scrawl = Rock_Salt({ variable: "--font-rock-salt", subsets: ["latin"], weight: "400" });

const brand = Montserrat_Alternates({
  variable: "--font-montserrat-alternates",
  subsets: ["latin"],
  weight: ["500", "600", "800"],
  style: ["normal", "italic"],
});

const display = DM_Serif_Display({
  variable: "--font-dm-serif-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const serif = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const sans = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const soft = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Developer, Designer & Artist`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Developer, Designer & Artist`,
    description: SITE.description,
  },
};

/** Dark site: tints the mobile browser bar and uses dark scrollbars and form controls. */
export const viewport: Viewport = {
  themeColor: "#0d0c0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [poster, scrawl, brand, display, serif, sans, soft].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} h-full`}>
      <body className="grain flex min-h-full flex-col">{children}</body>
    </html>
  );
}
