import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, siteUrl, isDemo } from "@/lib/site";
import "./globals.css";

const playfair = localFont({
  src: "../fonts/playfair.woff2",
  variable: "--font-playfair",
  weight: "400 900",
  display: "swap",
});

const sourceSans = localFont({
  src: "../fonts/sourcesans.woff2",
  variable: "--font-source-sans",
  weight: "300 700",
  display: "swap",
});

const yellowtail = localFont({
  src: "../fonts/yellowtail.woff2",
  variable: "--font-yellowtail",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Erie Baptist Church",
    "Baptist church Erie Kansas",
    "church in Erie KS",
    "Independent Baptist church Kansas",
    "KJV church near me",
    "Neosho County church",
    "Sunday School Erie Kansas",
    "Wednesday Bible study",
  ],
  authors: [{ name: site.name }],
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: siteUrl,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [
      {
        url: "/photos/candlelight-cover.jpg",
        width: 2046,
        height: 902,
        alt: "Christmas Candlelight Service at Erie Baptist Church",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/photos/candlelight-cover.jpg"],
  },
  robots: isDemo
    ? { index: false, follow: false, nocache: true }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      },
  icons: {
    icon: [{ url: "/photos/erie-baptist-logo-white.jpg", type: "image/jpeg" }],
    apple: [{ url: "/photos/erie-baptist-logo-white.jpg" }],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: site.shortName,
    statusBarStyle: "black-translucent",
  },
  category: "religion",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffdf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0d3866" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSans.variable} ${yellowtail.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-paper">
        {children}
        {/* Live chat bubble. A visitor's message opens a thread in the church's
            Slack channel; whoever answers there replies straight back into the
            bubble. This key is public by design — it only identifies which
            church the message belongs to.

            data-greeting-message is both the little popup above the bubble and
            the first line inside the chat. Naming the pastor is the point: it
            reads as one person to ask, not a support desk. Set here rather than
            in the chat backend because the attribute wins over the stored value
            — keeping it in one place, in the repo, where it can be edited. */}
        <script
          src="https://slackwebsitechat.vercel.app/widget/wbc-chat.js"
          data-api="https://slackwebsitechat.vercel.app"
          data-key="wbc_59eb46f836841317d2fd88be86f9fc8c0ff1668ee8f05c19"
          data-greeting-message="Do you have a question for Pastor Andrew?"
          defer
        />
      </body>
    </html>
  );
}
