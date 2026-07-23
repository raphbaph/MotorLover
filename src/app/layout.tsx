import type { Metadata } from "next";

import "./styles.css";

export const metadata: Metadata = {
  title: "MotorLover — Honda B16A",
  description: "An evidence-forward reference dossier for Honda's original VTEC engine.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
