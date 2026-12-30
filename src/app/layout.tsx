import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Vishwas Amrutha | DevOps & Cloud Engineer",
    template: "%s | Vishwas Amrutha",
  },
  description:
    "Software Engineer at Insurance Information Bureau of India owning CI/CD for 20+ production services. DevOps, Kubernetes, Docker, AWS, Terraform and observability.",
  keywords: [
    "DevOps Engineer",
    "Cloud Engineer",
    "SRE",
    "CI/CD",
    "Kubernetes",
    "Docker",
    "AWS",
    "Terraform",
    "GitOps",
    "Observability",
    "DevSecOps",
  ],
  authors: [{ name: "Vishwas Amrutha" }],
  creator: "Vishwas Amrutha",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Vishwas Amrutha",
    title: "Vishwas Amrutha | DevOps & Cloud Engineer",
    description:
      "CI/CD ownership for 20+ production services at IIB. Kubernetes, Docker, AWS, Terraform, GitOps and observability.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishwas Amrutha | DevOps & Cloud Engineer",
    description:
      "CI/CD ownership for 20+ production services at IIB. Kubernetes, Docker, AWS, Terraform, GitOps and observability.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#fff9f0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <ScrollToTop />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
