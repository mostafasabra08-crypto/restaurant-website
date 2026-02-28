import React from "react"
import type { Metadata } from 'next'
import { Cairo, Amiri } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: '--font-cairo' })
const amiri = Amiri({ weight: ['400', '700'], subsets: ["arabic", "latin"], variable: '--font-amiri' })

export const metadata: Metadata = {
  title: 'مطعم النكهات الشرقية | أشهى الأطباق العربية',
  description: 'مطعم النكهات الشرقية - تذوق أشهى الأطباق العربية والشرقية الأصيلة. مشاوي، كبسة، مندي، حلويات شرقية وأكثر. اطلب الآن عبر الواتساب.',
  keywords: ['مطعم عربي', 'أكل شرقي', 'مشاوي', 'كبسة', 'مندي', 'حلويات شرقية', 'الرياض'],
  openGraph: {
    title: 'مطعم النكهات الشرقية',
    description: 'أشهى الأطباق العربية والشرقية',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${amiri.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
