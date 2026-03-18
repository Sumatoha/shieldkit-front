import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { ToastProvider } from "@/components/shared/Toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShieldKit — Security toolkit for vibe coders",
  description:
    "The security scanner built for developers who build with AI. Connect your GitHub. Get your score in 2 minutes.",
  openGraph: {
    title: "ShieldKit — Security toolkit for vibe coders",
    description:
      "The security scanner built for developers who build with AI. Connect your GitHub. Get your score in 2 minutes.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} font-sans antialiased bg-bg text-ink`}
      >
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
