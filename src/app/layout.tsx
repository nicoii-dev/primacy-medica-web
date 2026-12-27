import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";

import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileCallBar } from "@/components/mobile-call-bar";
import { clinic } from "@/data/clinic";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${clinic.domain}`),
  title: {
    default: `${clinic.name} | Dialysis in Cagayan de Oro & Misamis Oriental`,
    template: `%s | ${clinic.name}`,
  },
  description: clinic.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${clinic.name} | Dialysis in Cagayan de Oro & Misamis Oriental`,
    description: clinic.description,
    url: "/",
    siteName: clinic.name,
    locale: "en_PH",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
   icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSans.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex-1 pb-24 md:pb-0">
            {children}
          </main>
          <SiteFooter />
        </div>
        <MobileCallBar />
      </body>
    </html>
  );
}
