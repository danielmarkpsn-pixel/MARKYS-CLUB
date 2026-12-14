import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MARKYS CLUB — Exclusive Content. Unlimited Possibilities.",
  description:
    "A premium members club for ideas, knowledge, creative resources, and exclusive experiences.",
  applicationName: "MARKYS CLUB",
  icons: { icon: "/brand/markys-icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
