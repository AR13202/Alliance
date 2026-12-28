import type { Metadata } from "next";
import Providers from "./providers";
import "../index.css";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from "@vercel/analytics/next";
import { Inter, Manrope, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import Clarity from "@/components/Clarity";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.allianceengineeringco.com"),
  title: {
    template: "%s | Alliance Engineering Company",
    default: "Current Transformer Manufacturer in India | Alliance Engineering Company",
  },
  description: "Alliance Engineering Company — ISO 9001:2015 certified manufacturer of current transformers, control transformers & industrial battery chargers in Chandigarh. GeM registered. 30+ years of precision manufacturing.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.allianceengineeringco.com",
  },
  keywords: [
    "Current Transformer Manufacturer",
    "Control Transformer Manufacturer",
    "Industrial Battery Charger",
    "Current Transformer India",
  ],
  appleWebApp: {
    title: "Alliance",
  },
  openGraph: {
    type: "website",
    siteName: "Alliance Engineering Company",
    title: "Current Transformer Manufacturer in India | Alliance Engineering Company",
    description: "Alliance Engineering Company — ISO 9001:2015 certified manufacturer of current transformers, control transformers & industrial battery chargers in Chandigarh. GeM registered. 30+ years of precision manufacturing.",
    url: "https://www.allianceengineeringco.com/",
    images: [
      {
        url: "/alliance_factory_og.png",
        width: 1200,
        height: 630,
        alt: "Alliance Engineering Company Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Current Transformer Manufacturer in India | Alliance Engineering Company",
    description: "Alliance Engineering Company — ISO 9001:2015 certified manufacturer of current transformers, control transformers & industrial battery chargers in Chandigarh. GeM registered. 30+ years of precision manufacturing.",
    images: ["/alliance_factory_og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID_NEW;
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  // const tagId = gaId || adsId;
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ManufacturingBusiness"],
        "@id": "https://www.allianceengineeringco.com/#organization",
        "name": "Alliance Engineering Company",
        "url": "https://www.allianceengineeringco.com",
        "logo": "https://www.allianceengineeringco.com/logo.png",
        "description": "ISO 9001:2015 certified manufacturer of current transformers, control transformers and industrial battery chargers. Established 1992. GeM registered. Chandigarh, India.",
        "foundingDate": "1992",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Plot No. 417, Industrial Area Phase 2",
          "addressLocality": "Chandigarh",
          "postalCode": "160002",
          "addressCountry": "IN"
        },
        "telephone": "+91-9417374546",
        "email": "info@allianceengineeringco.com",
        "hasMap": "https://maps.google.com/?q=Plot+417+Industrial+Area+Phase+2+Chandigarh",
        "sameAs": [
          "https://www.indiamart.com/alliance-engg-co/",
          "https://www.linkedin.com/company/alliance-engg-co/",
          "https://www.exportersindia.com/allianceenggco/"
        ],
        "knowsAbout": [
          "Current Transformers",
          "Control Transformers",
          "Industrial Battery Chargers",
          "Voltage Stabilizers",
          "IS 2705",
          "IEC 61869-2"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.allianceengineeringco.com/#website",
        "url": "https://www.allianceengineeringco.com",
        "name": "Alliance Engineering Company",
        "alternateName": ["Alliance Engineering", "Alliance Engineering Co", "Alliance Engineering Company Chandigarh"],
        "publisher": { "@id": "https://www.allianceengineeringco.com/#organization" }
      }
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/lt-current-transformer-panel.webp" as="image" type="image/webp" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
        {/* {gtmId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gtmId}`}
              strategy="afterInteractive"
            />
            <Script id="google-ads-tag" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
              `}
            </Script>
          </>
        )} */}

        {gtmId && (
          <Script
            id="google-tag-manager"
            strategy="beforeInteractive"
          >
            {`
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),
                    dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </Script>
        )}

      </head>
      <body className="bg-background text-foreground antialiased font-outline" suppressHydrationWarning>
        {gtmId && (
        <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <Providers>
          <Clarity />
          {children}
          <SpeedInsights />
          <Analytics />
        </Providers>
        {/* {tagId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                ${gaId ? `gtag('config', '${gaId}');` : ""}
                ${adsId ? `gtag('config', '${adsId}');` : ""}
              `}
            </Script>
          </>
        )}  */}
        {/* cloudflare script */}
        <script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "7dcc8ea8dc4644c88c90b32e4f5abfa2"}'></script>
      </body>
    </html>
  );
}
