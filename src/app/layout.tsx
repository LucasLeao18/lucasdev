import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lucas Leão | Desenvolvedor IA, Automação & Web",
  description: "Desenvolvedor focado em IA, automação e produtos web. Transformo ideias em sistemas escaláveis. Disponível para estágio e projetos freelance.",
  keywords: ["desenvolvedor", "IA", "automação", "web", "Python", "React", "Next.js", "freelancer", "Brasil"],
  authors: [{ name: "Lucas Leão" }],
  creator: "Lucas Leão",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://lucasleao.dev",
    siteName: "Lucas Leão",
    title: "Lucas Leão | Desenvolvedor IA, Automação & Web",
    description: "Desenvolvedor focado em IA, automação e produtos web. Transformo ideias em sistemas escaláveis.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Lucas Leão - Desenvolvedor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucas Leão | Desenvolvedor IA, Automação & Web",
    description: "Desenvolvedor focado em IA, automação e produtos web. Transformo ideias em sistemas escaláveis.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

