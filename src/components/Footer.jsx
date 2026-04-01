import { motion } from 'framer-motion'
import {
  GraduationCap, Phone, Mail, MapPin,
  Linkedin, Facebook, Instagram, Youtube, MessageCircle,
  ArrowRight,
} from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: 'home' },
  { name: 'About Us', href: 'about' },
  { name: 'Blog & Resources', href: 'blog' },
  { name: 'Contact Us', href: 'contact' },
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
]

const serviceLinks = [
  { name: 'University Admissions', href: 'services' },
  { name: 'Scholarship Guidance', href: 'scholarships' },
  { name: 'Ausbildung Programs', href: 'ausbildung' },
  { name: 'Student Visa', href: 'visa' },
  { name: 'Ausbildung Visa', href: 'visa' },
  { name: 'Job Seeker Visa', href: 'visa' },
]

const offices = [
  { country: '🇩🇪 Germany', city: 'Frankfurt am Main' },
  { country: '🇵🇰 Pakistan', city: 'Lahore Office' },
  { country: '🇳🇬 Nigeria', city: 'Lagos Office' },
  { country: '🇦🇪 UAE', city: 'Dubai Office' },
]

const socials = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: MessageCircle, href: '#', label: 'WhatsApp' },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center shadow-gold">
                <GraduationCap className="w-6 h-6 text-navy-dark" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-base">Scholar Solutions</div>
                <div className="text-white/40 text-[10px] font-medium tracking-wide">GLOBAL EDUCATION EXPERTS</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Empowering students from South Asia, Africa, and the Middle East to achieve their dreams of global education and careers.
            </p>

            {/* Social links */}
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-white/50 hover:bg-gold hover:text-navy-dark transition-all duration-200"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => link.href !== '#' ? scrollTo(link.href) : null}
                    className="text-white/50 hover:text-gold transition-colors text-sm flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/50 hover:text-gold transition-colors text-sm flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:[PHONE NUMBER]" className="text-white/50 hover:text-gold transition-colors text-sm">[PHONE NUMBER]</a>
                  <div className="text-white/30 text-xs">Mon–Sat, 9AM–7PM</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <a href="mailto:[EMAIL ADDRESS]" className="text-white/50 hover:text-gold transition-colors text-sm break-all">[EMAIL ADDRESS]</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm">[OFFICE ADDRESS]</span>
              </li>
            </ul>

            {/* Country Offices */}
            <div className="mt-6">
              <p className="text-white/30 text-xs font-medium uppercase tracking-wider mb-3">Our Offices</p>
              <div className="grid grid-cols-2 gap-1.5">
                {offices.map((o) => (
                  <div key={o.country} className="text-xs text-white/40 bg-white/5 rounded-lg px-2 py-1.5">
                    <div className="font-medium text-white/60">{o.country}</div>
                    <div className="text-white/30">{o.city}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter row */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center gap-5">
            <div className="flex-1 text-center md:text-left">
              <p className="text-white font-semibold text-sm mb-0.5">Subscribe to our newsletter</p>
              <p className="text-white/40 text-xs">Weekly scholarship alerts, visa tips, and study abroad news.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="form-input flex-1 md:w-60 bg-white/10 border-white/10 text-white placeholder-white/30 text-sm py-2.5 focus:ring-gold"
              />
              <button className="btn-primary flex-shrink-0 py-2.5 px-5 text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
            <p>© {new Date().getFullYear()} Scholar Solutions. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gold transition-colors">Cookie Policy</a>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex">
                {['🇩🇪','🇵🇰','🇳🇬','🇦🇪'].map((f, i) => (
                  <span key={i} className="text-sm">{f}</span>
                ))}
              </span>
              <span>Global Offices</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
