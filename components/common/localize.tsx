"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import EN from "country-flag-icons/react/1x1/GB"
import DE from "country-flag-icons/react/1x1/DE"

import { useRouter as useIntlRouter, usePathname as useIntlPathname } from "@/i18n/navigation"
import { Locale, useLocale } from "next-intl"
import { ChevronsUpDown } from "lucide-react"
import { useParams } from "next/navigation"

export function Localize() {
  const router = useIntlRouter()
  const pathname = useIntlPathname()
  const locale = useLocale()
  const params = useParams()

  const languages = [
    { code: "en", label: "English", Flag: EN },
    { code: "de", label: "Deutsch", Flag: DE },
  ]

  const currentLocale: any = languages.find((l) => l.code === locale) ?? languages[0]

  const handleChange = async (nextLocale: Locale) => {
    return router.replace(pathname as any, { locale: nextLocale })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={(props) => (
          <Button {...props} variant="ghost" size="icon-sm" className="flex items-center">
            <currentLocale.Flag className="size-4 rounded-full" />
          </Button>
        )}
      />

      <DropdownMenuContent className="w-40 space-y-2 p-1.5" align="start">
        {languages.map(({ code, label, Flag }) => (
          <DropdownMenuItem key={code} onClick={() => handleChange(code as any)} className="flex cursor-pointer items-center gap-2">
            <Flag className="size-5 rounded-full" />
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
