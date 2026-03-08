import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: '700',
})

export const metadata: Metadata = {
  title: 'Saad Amjad - Full-Stack Developer & Creative Problem Solver',
  description: 'Portfolio of Saad Amjad, a full-stack developer specializing in modern web technologies, React, Next.js, and creative problem-solving.',
  keywords: ['Saad Amjad', 'Full-Stack Developer', 'Web Developer', 'React', 'Next.js', 'TypeScript', 'Portfolio'],
  authors: [{ name: 'Saad Amjad' }],
  openGraph: {
    title: 'Saad Amjad - Full-Stack Developer',
    description: 'Portfolio showcasing projects, skills, and experience in modern web development.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  )
}
