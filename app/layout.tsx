import type { Metadata, Viewport } from "next"
import { Nunito, Fredoka } from "next/font/google"

import "./globals.css"

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
})

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
})

export const metadata: Metadata = {
  title: "Le Petit Bac : le jeu des mots qui commencent bien",
  description:
    "Le jeu du Petit Bac : trouvez un mot par catégorie, seul contre l'adversaire ou à plusieurs. Validation hors ligne, catégories personnalisables et records locaux.",
  authors: [{ name: "Geoffroy Streit (Hylst)" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://games.hylst.fr/petit-bac/" },
  openGraph: {
    type: "website",
    url: "https://games.hylst.fr/petit-bac/",
    siteName: "Hylst Games",
    locale: "fr_FR",
    title: "Le Petit Bac : le jeu des mots qui commencent bien",
    description: "Un mot par catégorie, une lettre au hasard, et le premier qui crie Bac.",
    images: [
      {
        url: "https://games.hylst.fr/petit-bac/og-image.png",
        width: 1200,
        height: 630,
        alt: "Le Petit Bac, plateau de jeu et lettres colorées",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Petit Bac",
    description: "Un mot par catégorie, une lettre au hasard, et le premier qui crie Bac.",
    images: ["https://games.hylst.fr/petit-bac/og-image.png"],
  },
  icons: {
    icon: [{ url: "/petit-bac/favicon.png", sizes: "32x32", type: "image/png" }],
    apple: "/petit-bac/apple-touch-icon.png",
  },
  manifest: "/petit-bac/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Petit Bac",
  },
  keywords: ["petit bac", "jeu de mots", "stop", "bac", "jeu", "famille"],
}

export const viewport: Viewport = {
  themeColor: "#E8652D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${nunito.variable} ${fredoka.variable}`}>
      <head>
        <meta property="og:image:type" content="image/png" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
