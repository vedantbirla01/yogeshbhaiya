"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, MessageCircle, Sparkles } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  const whatsappLink =
    "https://wa.me/919691942247?text=Hi%20Yogesh%20Kushwah,%20I'm%20interested%20in%20NEET%20counseling."

  const handleMobileLinkClick = () => {
    setOpen(false)
  }

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#plans", label: "Plans" },
    { href: "/contact", label: "Contact Us" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75">
      <div className="container flex h-16 items-center justify-between">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm text-slate-500">NEET Counseling</span>
            <span className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-primary transition-colors">
              Yogesh Kushwah
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-all hover:bg-slate-100 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}

          <Button className="ml-2 bg-primary hover:bg-primary/90 shadow-sm" asChild>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl">
              <Menu className="h-5 w-5" />
              <VisuallyHidden>Open navigation menu</VisuallyHidden>
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-[300px] sm:w-[340px] p-0">
            <VisuallyHidden asChild>
              <h2>Main Navigation</h2>
            </VisuallyHidden>

            <div className="border-b border-slate-200 p-5">
              <p className="text-xs uppercase tracking-wide text-slate-500">Brand</p>
              <h3 className="text-lg font-bold text-slate-900">Yogesh Kushwah</h3>
              <p className="text-sm text-slate-600">NEET Counseling & Guidance</p>
            </div>

            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileLinkClick}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}

              <Button className="mt-3 h-11 w-full" asChild>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center"
                  onClick={handleMobileLinkClick}
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
