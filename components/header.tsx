"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">V</span>
          </div>
          <span className="text-xl font-bold text-foreground">Du Lịch Việt Nam</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#destinations" className="text-foreground hover:text-primary transition">
            Điểm Đến
          </a>
          <a href="#culture" className="text-foreground hover:text-primary transition">
            Văn Hóa
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition">
            Liên Hệ
          </a>
          <a
            href="tel:0964873431"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition"
          >
            <Phone size={18} />
            0964873431
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden">
            <div className="flex flex-col gap-4 p-4">
              <a href="#destinations" className="text-foreground hover:text-primary transition">
                Điểm Đến
              </a>
              <a href="#culture" className="text-foreground hover:text-primary transition">
                Văn Hóa
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition">
                Liên Hệ
              </a>
              <a
                href="tel:0964873431"
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition w-full justify-center"
              >
                <Phone size={18} />
                0964873431
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
