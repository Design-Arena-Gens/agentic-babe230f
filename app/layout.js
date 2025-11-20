export const metadata = {
  title: 'Johny Johny Yes Papa - Peekaboo Cartoon',
  description: 'An animated cartoon character singing Johny Johny Yes Papa with peekaboo effects',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
