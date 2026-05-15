import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Track 1099 Contractor Expenses for Taxes',
  description: 'Categorize business expenses, log mileage, and generate tax-ready reports. Built for 1099 contractors, gig workers, and freelancers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="07abbabc-ee08-446f-b6e3-2bdb5a5eac6d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
