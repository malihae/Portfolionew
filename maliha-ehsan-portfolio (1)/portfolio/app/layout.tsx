import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const SITE_URL = "https://malihaehsan.dev"; // TODO: replace with final domain

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Maliha Ehsan — AI/ML Researcher & Software Engineer",
    template: "%s · Maliha Ehsan",
  },
  description:
    "Portfolio of Maliha Ehsan, a final-year Computer Science student specializing in machine learning, explainable AI, computer vision, and compiler construction. Building at the intersection of interpretable systems and applied AI.",
  keywords: [
    "Maliha Ehsan portfolio",
    "AI researcher",
    "machine learning engineer",
    "explainable AI",
    "computer vision",
    "compiler construction",
    "software engineering intern",
    "UMT Lahore computer science",
  ],
  authors: [{ name: "Maliha Ehsan" }],
  openGraph: {
    title: "Maliha Ehsan — AI/ML Researcher & Software Engineer",
    description:
      "Final-year CS student building interpretable ML systems, compilers, and applied AI products. Open to research and software engineering internships.",
    url: SITE_URL,
    siteName: "Maliha Ehsan — Portfolio",
    type: "website",
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maliha Ehsan — AI/ML Researcher & Software Engineer",
    description:
      "Final-year CS student building interpretable ML systems, compilers, and applied AI products.",
    images: ["/images/og-cover.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Maliha Ehsan",
              url: SITE_URL,
              jobTitle: "Computer Science Student / AI & ML Researcher",
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: "University of Management and Technology, Lahore",
              },
              knowsAbout: [
                "Machine Learning",
                "Explainable AI",
                "Computer Vision",
                "Natural Language Processing",
                "Compiler Construction",
              ],
              sameAs: [
                "https://github.com/[your-username]",
                "https://linkedin.com/in/[your-username]",
              ],
            }),
          }}
        />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
