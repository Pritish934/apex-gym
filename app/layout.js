import './globals.css'

export const metadata = {
  title: 'APEX GYM — Forge Your Legend',
  description: "Kolkata's #1 Premium Gym. World-class equipment, elite coaching, 24/7 access.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
