import type { Metadata, Viewport } from "next";
import { Anton, Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { getContent, hasLocale, locales } from "@/content";
import "../globals.css";

// Poppins is not a variable font, so every weight in the type scale is listed.
const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
});

// Condensed display face, only for the hero headline and section titles.
const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Runs before first paint: applies the saved theme, or the system theme when
 * nothing is saved, so there is no flash of the wrong theme. It also marks
 * <html data-js> so scroll-reveal content only starts hidden when JS can
 * reveal it.
 */
const themeScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","");try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t)}catch(e){}})()`;

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang);
  // Set by Vercel at build time; link previews need absolute URLs.
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

  return {
    metadataBase: new URL(
      productionHost ? `https://${productionHost}` : "http://localhost:3000",
    ),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "profile",
      locale: lang === "es" ? "es_CO" : "en_US",
      images: [
        { url: "/images/og.jpg", width: 1200, height: 630, alt: meta.title },
      ],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F1E9" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1712" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      data-theme="light"
      suppressHydrationWarning
      className={`${poppins.variable} ${anton.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
