"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {Sheet, SheetContent, SheetTitle, SheetTrigger} from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image";

const navigation = [
  { name: "Welcome", href: "/" },
  { name: "Info", href: "/info" },
  { name: "Venue", href: "/venue" },
  { name: "Organizing Committee", href: "/organizing-committee" },
  { name: "Program", href: "/program" },
  { name: "Registration", href: "/registration" },
  { name: "Speakers", href: "/speakers" },
  { name: "Accommodation and Travel", href: "/accommodation&travel" },
  { name: "Producer Day", href: "/producerday" },
  { name: "Sponsors", href: "/sponsors" },
  { name: "Attractions", href: "/attractions" },
  { name: "Abstract Submission", href: "/abstract-submission" },
  { name: "Special Events", href: "/special-events" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-start gap-3">
          {/* Logo */}
          <div className="relative flex-1 basis-1/3 min-w-0 aspect-[3/2]">
            <Image
                src="/ColostrumLogo.png"
                alt="Colostrum logo"
                fill
                sizes="(max-width: 768px) 90vw, (max-width: 1024px) 40vw, 300px"
                className="object-contain"
                priority
            />
          </div>


          {/* Content */}
          <div className="flex-1 basis-1/2 min-w-0 w-full">
            <h1 className="text-2xl font-semibold text-gray-800 mb-5 mt-8">II International Scientific Meeting on
              Colostrum</h1>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex flex-wrap gap-x-6 gap-y-2">
              {navigation.map((item) => (
                  <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                          "text-blue-600 hover:text-blue-800 transition-colors text-xl font-medium",
                          pathname === item.href && "text-blue-800 font-semibold",
                      )}
                  >
                    {item.name}
                  </Link>
              ))}
            </nav>

            {/* Mobile Navigation */}
            <div className="lg:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTitle className={"text-blue-400 top-2"}></SheetTitle>
                <SheetTrigger asChild>
                  <Button variant="outline" size="default">
                    <Menu className="h-5 w-5"/>
                    <span className="ml-2">Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px]">
                  <div className="flex flex-col space-y-4 mt-4">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "text-blue-600 hover:text-blue-800 transition-discrete hover:ml-6 transition-colors font-medium ml-4",
                                pathname === item.href && "text-blue-800 font-semibold ml-4",
                            )}
                        >
                          {item.name}
                        </Link>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
