"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

const navigation = [
  { name: "Welcome",                href: "/" },
  { name: "Info",                   href: "/info" },
  { name: "Venue",                  href: "/venue" },
  { name: "Organizing Committee",   href: "/organizing-committee" },
  { name: "Program",                href: "/program" },
  { name: "Registration",           href: "/registration" },
  { name: "Speakers",               href: "/speakers" },
  { name: "Accommodation & Travel", href: "/accommodation&travel" },
  { name: "Producer Day",           href: "/producerday" },
  { name: "Sponsors",               href: "/sponsors" },
  { name: "Attractions",            href: "/attractions" },
  { name: "Abstract Submission",    href: "/abstract-submission" },
  { name: "Special Events",         href: "/special-events" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-md">
      {/* Accent strip */}
      <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-amber-400" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-start gap-5">

          {/* Logo — 1/5 width */}
          <div className="relative shrink-0 w-1/5 aspect-[3/2]">
            <Image
              src="/ColostrumLogo.png"
              alt="Colostrum logo"
              fill
              sizes="(max-width: 768px) 20vw, 200px"
              className="object-contain"
              priority
            />
          </div>

          {/* Title + nav */}
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-3 mt-1 leading-snug">
              II International Scientific Meeting on Colostrum
            </h1>

            {/* Desktop nav */}
            <nav className="hidden lg:flex flex-wrap gap-x-1 gap-y-1.5">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
                    pathname === item.href
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Mobile menu trigger */}
            <div className="lg:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                  >
                    <Menu className="h-4 w-4 mr-2" />
                    Menu
                  </Button>
                </SheetTrigger>

                <SheetContent side="right" className="w-[280px] p-0 flex flex-col">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>

                  {/* Drawer header */}
                  <div className="bg-gradient-to-br from-orange-500 to-amber-400 px-5 py-5 shrink-0">
                    <div className="relative w-28 h-16 mb-3">
                      <Image
                        src="/ColostrumLogo.png"
                        alt="Colostrum logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <p className="text-white font-semibold text-sm leading-snug">
                      II International Scientific Meeting on Colostrum
                    </p>
                  </div>

                  {/* Drawer links */}
                  <nav className="flex flex-col py-2 overflow-y-auto">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "px-5 py-3 text-sm font-medium border-l-4 transition-colors",
                          pathname === item.href
                            ? "text-orange-700 bg-orange-50 border-orange-500"
                            : "text-gray-700 hover:bg-gray-50 hover:text-orange-600 border-transparent"
                        )}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>

          </div>
        </div>
      </div>
    </header>
  )
}
