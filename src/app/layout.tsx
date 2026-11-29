import type { Metadata } from "next";

import { Dela_Gothic_One, Unbounded, Montserrat, Onest } from "next/font/google";

import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

import "./globals.css";
import "./reset.css";
import StoreProvider from "./redux/provider/Provider";
import Script from "next/script";
import { Toaster } from "sonner";

const delaGothic = Dela_Gothic_One({
  variable: "--font-dela-gothic",
  subsets: ["latin"],
  weight: "400",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s - ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "CRM",
    "CRM для заявок",
    "заявки з сайту",
    "облік клієнтів",
    "CRM Україна",
    "Lentra",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "uk_UA",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "CB8F3YZKgFS9fRk1VeNQQFsZRGGaAMMuzD4qSQIo5_s",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className={`${delaGothic.variable} ${unbounded.variable} ${montserrat.variable} ${onest.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>{children}</StoreProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            classNames: {
              toast: "custom-toast",
              title: "custom-toast-title",
              description: "custom-toast-description",
            },
          }}
        />
      </body>

      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-X03SRPNV14"
        strategy="afterInteractive"
      />

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-X03SRPNV14');
        `}
      </Script>
    </html>
  );
}
