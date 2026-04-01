import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GraduationCap, Award, Wrench, FileText,
  ChevronDown, Menu, X, Phone,
} from 'lucide-react'

const navLinks = [
  { name: 'Home', href: 'home' },
  { name: 'Services', href: 'services', hasDropdown: true },
  { name: 'Scholarships', href: 'scholarships' },
  { name: 'Ausbildung', href: 'ausbildung' },
  { name: 'Visa', href: 'visa' },
  { name: 'About Us', href: 'about' },
  { name: 'Blog', href: 'blog' },
  { name: 'Contact', href: 'contact' },
]

const serviceDropdown = [
  { icon: GraduationCap, name: 'University Admissions', desc: 'End-to-end application support', href: 'services', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: Award, name: 'Scholarship Guidance', desc: 'Fully-funded programs worldwide', href: 'scholarships', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: Wrench, name: 'Ausbildung Programs', desc: "Germany's dual vocational training", href: 'ausbildung', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: FileText, name: 'Visa Consultation', desc: 'Expert visa & permit guidance', href: 'visa', color: 'text-purple-600', bg: 'bg-purple-50' },
]

const languages = ['EN', 'DE', 'AR', 'UR']

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [activeLang, setActiveLang] = useState('EN')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    scrollTo(href)
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-sm shadow-navy' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav('home')}
              className="flex items-center gap-2.5 flex-shrink-0"
            >
              <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center shadow-gold">
                <GraduationCap className="w-5 h-5 text-navy-dark" />
              </div>
              <div className="text-left">
                <div className={`font-display font-bold text-base leading-tight transition-colors ${scrolled ? 'text-navy-dark' : 'text-white'}`}>
                  Scholar Solutions
                </div>
                <div className={`text-[10px] leading-tight font-medium tracking-wide transition-colors ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
                  GLOBAL EDUCATION EXPERTS
                </div>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        scrolled ? 'text-gray-700 hover:text-navy' : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 p-3 space-y-1"
                        >
                          {serviceDropdown.map((s) => (
                            <button
                              key={s.name}
                              onClick={() => { handleNav(s.href); setDropdownOpen(false) }}
                              className="w-full flex items-start gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors text-left group"
                            >
                              <div className={`w-8 h-8 ${s.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                                <s.icon className={`w-4 h-4 ${s.color}`} />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-gray-900 group-hover:text-navy transition-colors">{s.name}</div>
                                <div className="text-xs text-gray-500">{s.desc}</div>
                              </div>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <button
                    key={link.name}
                    onClick={() => handleNav(link.href)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      scrolled ? 'text-gray-700 hover:text-navy' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </button>
                )
              )}
            </nav>

            {/* Right Controls */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Language Toggle */}
              <div className="flex items-center bg-white/10 rounded-lg p-0.5">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveLang(lang)}
                    className={`text-xs px-2 py-1 rounded-md font-semibold transition-all ${
                      activeLang === lang
                        ? 'bg-gold text-navy-dark shadow-sm'
                        : scrolled
                        ? 'text-gray-500 hover:text-navy'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <a
                href="tel:[PHONE NUMBER]"
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  scrolled ? 'text-navy' : 'text-white/90'
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                [PHONE NUMBER]
              </a>

              <button
                onClick={() => handleNav('contact')}
                className="btn-primary text-sm py-2.5"
              >
                Book Free Consultation
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-md transition-colors ${
                scrolled ? 'text-navy' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed right-0 top-0 h-full w-[300px] bg-white z-50 shadow-2xl lg:hidden flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-navy-dark" />
                  </div>
                  <span className="font-display font-bold text-navy-dark text-sm">Scholar Solutions</span>
                </div>
                <button onClick={() => setMobileOpen(false)}>
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Drawer Nav */}
              <nav className="flex-1 overflow-y-auto py-3 px-4 space-y-0.5">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNav(link.href)}
                    className="w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:bg-navy/5 hover:text-navy font-medium transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-gray-100 space-y-3">
                <div className="flex gap-1.5">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveLang(lang)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        activeLang === lang ? 'bg-gold text-navy-dark' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => handleNav('contact')}
                  className="btn-primary w-full text-sm"
                >
                  Book Free Consultation
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
