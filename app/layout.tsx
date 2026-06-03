import { Geist_Mono, Manrope } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Toaster } from "@/components/ui/sonner"
import UrlPopover from "@/components/url-popover"
import { headers } from "next/headers"

const manrope = Manrope({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const Navbar = async () => {
  const headersList = await headers()
  const host = headersList.get("host")

  return (
    <div className="flex w-full flex-row items-center justify-end gap-2 p-10 px-15">
      <UrlPopover host={host ?? ""} />
      <ThemeToggle />
    </div>
  )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        manrope.variable
      )}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex w-full flex-col items-center justify-center">
            <Navbar />
            {children}
          </div>
          <Toaster richColors={true} position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  )
}
