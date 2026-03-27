import { Inter, Playfair_Display, Geist_Mono } from "next/font/google"
import "../globals.css"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/app/theme.provider"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { AppProvider } from "../app.provider"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { setRequestLocale } from "next-intl/server"
import { initialData } from "@/lib/initial-data"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return {
    title: {
      template: `%s | ${initialData.appName}`,
      default: `${initialData.appName} | ${initialData.appSlogan}`,
    },
    description: initialData.appDesc,
    metadataBase: initialData.appUrl,
    alternates: { canonical: `/${locale}` },
  }
}

export default async function LocaleLayout({ params, children }: Props) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  const initialState = { globalData: { ...initialData } }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn("font-sans antialiased", inter.variable, playfair.variable, fontMono.variable)}
    >
      <body>
        <ThemeProvider>
          <NextIntlClientProvider>
            <AppProvider initialState={initialState}>
              {children}
            </AppProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
