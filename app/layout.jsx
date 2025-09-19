import { Geist, Geist_Mono } from "next/font/google"
import ClientProviders from "../components/ClientProviders"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata = {
  title: "Game Arena",
  description: "Modern vibeful gaming site",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ClientProviders />
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
          {/* Full screen content */}
          <main className="flex-1 w-full h-full">{children}</main>
        </div>
      </body>
    </html>
  )
}
