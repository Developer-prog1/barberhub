import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Noto_Sans_Armenian, Noto_Serif_Armenian } from "next/font/google";
import "@/app/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RoutePrefetcher } from "@/components/navigation/RoutePrefetcher";
import { ServiceLabelsProvider } from "@/components/services/ServiceLabelsProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { THEME_INIT_SCRIPT } from "@/components/theme/theme-init-script";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { getServiceLabelMap } from "@/lib/data/services";

const displayFont = Noto_Serif_Armenian({
  subsets: ["armenian", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display-family",
  display: "swap",
});

const sansFont = Noto_Sans_Armenian({
  subsets: ["armenian", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Barber Shop`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0e10" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  const serviceLabels = await getServiceLabelMap();

  return (
    <html lang="hy" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${displayFont.variable} ${sansFont.variable} flex min-h-screen flex-col`}
      >
        <ThemeProvider>
          <ServiceLabelsProvider labels={serviceLabels}>
            <Suspense fallback={null}>
              <RoutePrefetcher />
            </Suspense>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </ServiceLabelsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
