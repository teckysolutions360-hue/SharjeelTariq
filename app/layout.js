import "./globals.css";
import logoImage from "./public/logo.webp";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

const bodyFont = Inter({ subsets: ["latin"], variable: "--font-inter" });
const displayFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

const siteUrl = "https://sharjeeltariq.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [{ url: logoImage.src, type: "image/webp" }],
    apple: [{ url: logoImage.src, type: "image/webp" }],
  },
  title: {
    default: "Sharjeel Tariq | Full-Stack Developer, AI Engineer & SEO Specialist",
    template: "%s | Sharjeel Tariq",
  },
  description:
    "Sharjeel Tariq builds fast websites, SaaS products, AI agents, Shopify stores, and SEO systems for ambitious businesses worldwide.",
  keywords: [
    "Sharjeel Tariq",
    "full-stack developer",
    "AI engineer",
    "AI agent developer",
    "Next.js developer",
    "Shopify developer",
    "SEO specialist",
    "Pakistan web developer",
  ],
  authors: [{ name: "Sharjeel Tariq", url: siteUrl }],
  creator: "Sharjeel Tariq",
  publisher: "Sharjeel Tariq",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sharjeel Tariq",
    title: "Sharjeel Tariq | Full-Stack Developer, AI Engineer & SEO Specialist",
    description:
      "Premium web development, AI automation, Shopify builds, and SEO systems by Sharjeel Tariq.",
    images: [
      {
        url: "/hero.webp",
        width: 1200,
        height: 630,
        alt: "Sharjeel Tariq - Full-Stack Developer and AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharjeel Tariq | Full-Stack Developer & AI Engineer",
    description:
      "Web development, AI agents, Shopify, SaaS, and SEO systems built for growth.",
    images: ["/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Sharjeel Tariq",
      url: siteUrl,
      image: `${siteUrl}/about.webp`,
      jobTitle: "Full-Stack Developer, AI Engineer, and SEO Specialist",
      email: "mailto:teckysolutions360@gmail.com",
      telephone: "+923259579107",
      address: {
        "@type": "PostalAddress",
        addressCountry: "PK",
        addressLocality: "Rawalpindi",
      },
      sameAs: [
        "https://github.com/csharjeel360-eng",
        "https://www.linkedin.com/in/sharjeel-tariq-423327242/",
        "https://www.threads.com/@sharjeelt360",
        "https://wa.me/923259579107",
      ],
      knowsAbout: [
        "Full-stack web development",
        "Artificial intelligence",
        "AI agents",
        "Search engine optimization",
        "Shopify development",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "Sharjeel Tariq Digital Services",
      url: siteUrl,
      description:
        "Full-stack development, AI automation, Shopify development, SaaS builds, and SEO services.",
      email: "mailto:teckysolutions360@gmail.com",
      telephone: "+923259579107",
      image: `${siteUrl}/hero.webp`,
      priceRange: "$$",
      areaServed: "Worldwide",
      founder: { "@id": `${siteUrl}/#person` },
      serviceType: [
        "Web Development",
        "AI Agent Development",
        "SaaS Development",
        "Shopify Development",
        "SEO Optimization",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Sharjeel Tariq",
      description: "Portfolio of Sharjeel Tariq, full-stack developer and AI engineer.",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
