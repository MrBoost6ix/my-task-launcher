import './globals.css'

export const metadata = {
  title: 'Command Center',
  description: 'Task Manager and Launcher',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
