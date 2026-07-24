import type { Metadata } from "next";

import "./styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "MotorLover — Honda B16A",
  description: "An evidence-forward reference dossier for Honda's original VTEC engine.",
  applicationName: "MotorLover",
  keywords: ["Honda B16A", "engine encyclopedia", "VTEC", "passenger-car engines"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "MotorLover — Honda B16A",
    description: "An evidence-forward reference dossier for Honda's original VTEC engine.",
    type: "article",
    url: "/",
    siteName: "MotorLover",
  },
  twitter: {
    card: "summary_large_image",
    title: "MotorLover — Honda B16A",
    description: "An evidence-forward reference dossier for Honda's original VTEC engine.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
