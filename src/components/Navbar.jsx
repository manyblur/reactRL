import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/95 border-b border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 sm:h-16 md:h-20">
        <div className="flex items-center gap-2 group cursor-pointer">
          <img
            src="/logo.png"
            alt="Codeflow"
            className="h-10 sm:h-12 w-auto object-contain"
          />
          <span className="text-lg sm:text-xl md:text-2xl font-medium">
            <span className="text-white">GIP RELAIS</span>
            <span className="text-blue-400"> LOGEMENT</span>
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden sm:flex items-center space-x-6 lg:space-x-8">
          <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base">
            Features
          </a>
          <a href="#pricing" className="text-gray-300 hover:text-white text-sm lg:text-base">
            Pricing
          </a>
          <a href="#testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base">
            Testimonials
          </a>
          <a href="#contact" className="text-gray-300 hover:text-white text-sm lg:text-base">
            Contact
          </a>
        </div>

        {/* Mobile button */}
        <button
          className="sm:hidden p-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors"
          aria-label="Open menu"
          onClick={() => setMobileMenuIsOpen((prev) => !prev)}
        >
          {mobileMenuIsOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          ) : (
            <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuIsOpen && (
        <div className="sm:hidden px-4 sm:px-6 lg:px-8 pb-4">
          <div className="flex flex-col gap-2">
            <a href="#features" className="text-gray-300 hover:text-white text-sm">
              Features
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-white text-sm">
              Pricing
            </a>
            <a href="#testimonials" className="text-gray-300 hover:text-white text-sm">
              Testimonials
            </a>
            <a href="#contact" className="text-gray-300 hover:text-white text-sm">
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}