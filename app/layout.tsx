import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://etorocha.com.br"),
  title: "Éto Rocha | Tecnologia que resolve",
  description: "Aplicações sob medida, sistemas, dashboards, integrações e automações para reduzir tarefas manuais e organizar a operação da sua empresa.",
  alternates: { canonical: "/" },
  icons: { icon: { url: "/eto-icon.png", type: "image/png" }, shortcut: "/eto-icon.png", apple: "/eto-icon.png" },
  openGraph: {
    title: "Éto Rocha | Tecnologia que resolve",
    description: "Tecnologia sob medida para simplificar processos e dar mais controle ao seu negócio.",
    type: "website",
    locale: "pt_BR",
    url: "/"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>;
}
