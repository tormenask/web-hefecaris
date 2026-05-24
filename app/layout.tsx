import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NOIR MAISON — Moda Masculina de Lujo',
  description:
    'Descubre la colección definitiva de moda masculina premium y fragancias exclusivas. Elegancia que deja huella.',
  keywords: ['moda masculina', 'lujo', 'perfumes exclusivos', 'ropa premium', 'trajes'],
  openGraph: {
    title: 'NOIR MAISON — Elegancia que deja huella',
    description: 'Moda masculina de lujo y fragancias exclusivas.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${cormorant.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
