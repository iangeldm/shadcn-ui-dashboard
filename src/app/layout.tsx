import type { Metadata } from "next"
import { Inter as FontSans } from "next/font/google"
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { Toaster } from "@/components/ui/toaster"
import { SITE } from "@/config/site"
import { cn } from "@/libs/utils"
import { ThemeProvider } from "@/provider/providers"
import "../styles/globals.css"

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-inter"
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.seo.url),
  title: {
    default: SITE.seo.title,
    template: SITE.seo.titleTemplate
  },
  description: SITE.seo.description,
  keywords: [...SITE.seo.keywords],
  applicationName: SITE.info.name,
  authors: [{ name: SITE.author.name, url: SITE.author.url }],
  creator: SITE.author.name,
  openGraph: {
    type: "website",
    siteName: SITE.info.name,
    title: SITE.seo.title,
    description: SITE.seo.description,
    url: SITE.seo.url,
    locale: SITE.seo.locale
  },
  twitter: {
    card: "summary",
    title: SITE.seo.title,
    description: SITE.seo.description,
    creator: SITE.author.twitterHandle
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang={SITE.seo.lang}
      suppressHydrationWarning
    >
      <body
        className={cn(
          "bg-background min-h-screen font-sans antialiased",
          fontSans.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <SonnerToaster richColors />
        <Toaster />
      </body>
    </html>
  )
}
