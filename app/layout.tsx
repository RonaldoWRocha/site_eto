import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Éto Rocha | Portfólio, sistemas e produtos digitais",
  description:
    "Portfólio de Éto Rocha: sistemas sob medida, produtos digitais, automações, trajetória profissional e produtos como o LeadFlow.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  },
  openGraph: {
    title: "Éto Rocha",
    description:
      "Portfólio profissional com sistemas, produtos digitais, automações e serviços sob medida.",
    type: "website",
    locale: "pt_BR",
    url: "https://etorocha.com.br"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
