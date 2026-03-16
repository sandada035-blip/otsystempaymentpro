import "./globals.css"

export const metadata = {
  title: "School System Pro",
  description: "Admin and user roles"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
