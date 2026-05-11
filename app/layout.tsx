import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypeQuest — Gamified Typing Practice for Developers',
  description: 'Level up your typing speed with novels, code repos, and technical docs. RPG-style XP, achievements, and leaderboards.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="688c3043-522e-47d8-945c-799ccf9751b7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
