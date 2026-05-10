import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WaveClubs — The All-in-One Platform for Surf Businesses",
  description:
    "Manage bookings, sessions, equipment, and payments for your surf camp, club, or school. Automate WhatsApp & Instagram messaging and grow your business with WaveClubs.",
  keywords: [
    "surf camp management",
    "surf school software",
    "surf club booking",
    "surf business platform",
    "surf CRM",
    "wave clubs",
  ],
  openGraph: {
    title: "WaveClubs — The All-in-One Platform for Surf Businesses",
    description:
      "Manage bookings, sessions, equipment, and payments. Automate messaging. Grow your surf business.",
    type: "website",
    url: "https://waveclubs.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
    <html lang="en" suppressHydrationWarning>
      <head>meta name="facebook-domain-verification" content="p86codbpo1rm5g2fhqx6tlvqncvp60" /></head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
