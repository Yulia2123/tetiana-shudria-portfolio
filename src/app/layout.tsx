import type { Metadata } from "next";
import { Oswald, Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Header from "@/components/Header/Header";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tetiana-shudria-portfolio.burcob.online"),

  title: {
    default: "Tetiana Shudria | UI/UX Designer",
    template: "%s | Tetiana Shudria",
  },

  description:
    "Тетяна Шудрія — UI/UX Design. Створюю дизайн сайтів, вебінтерфейсів і мобільних застосунків. Поєдную продуману структуру, зручність взаємодії та виразний візуальний стиль.",

  icons: {
    icon: "/icons/favicon.svg",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: "/",
    title: "Tetiana Shudria | UI/UX Designer",
    description: "Website design, UX/UI and responsive digital interfaces.",
    siteName: "Tetiana Shudria Portfolio",
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "J84X6ezOA1kFJcJ3AwBq5vjTyHLvPcf9Pc4g_u95bKw",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body
        className={`${bebasNeue.variable} ${oswald.variable} ${manrope.variable}`}
      >
        <Header />
        {children}

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#171917",
              color: "#ffffff",
              borderRadius: "12px",
              padding: "16px 24px",
              fontFamily: "var(--font-manrope)",
            },
            success: {
              iconTheme: {
                primary: "#d5f45b",
                secondary: "#171917",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
