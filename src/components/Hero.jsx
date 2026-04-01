import { motion } from 'framer-motion'
import { ArrowRight, Star, CheckCircle, Users, Building2, Globe2, TrendingUp } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const destinations = [
  { label: '🇩🇪', name: 'Germany', x: '51%', y: '31%' },
  { label: '🇬🇧', name: 'UK', x: '44%', y: '28%' },
  { label: '🇨🇦', name: 'Canada', x: '22%', y: '29%' },
  { label: '🇦🇺', name: 'Australia', x: '80%', y: '70%' },
  { label: '🇺🇸', name: 'USA', x: '18%', y: '38%' },
  { label: '🇯🇵', name: 'Japan', x: '83%', y: '34%' },
]

const stats = [
  { icon: Users, value: '10,000+', label: 'Students Placed' },
  { icon: Building2, value: '150+', label: 'Partner Universities' },
  { icon: TrendingUp, value: '98%', label: 'Visa Approval Rate' },
  { icon: Globe2, value: '50+', label: 'Countries Served' },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #001D3D 0%, #003566 50%, #004488 100%)' }}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-5 bg-gold" />
        <div className="absolute bottom-0 -left-20 w-96 h-96 rounded-full opacity-5 bg-gold" />
        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

            {/* Left: Text */}
            <div className="space-y-8">
              {/* Trust badge */}
              <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium px-4 py-2 rounded-full">
                <span className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" />
                  ))}
                </span>
                Rated 4.9/5 by 2,400+ Students
              </motion.div>

              {/* Headline */}
              <motion.h1 {...fadeUp(0.2)} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Your Gateway to{' '}
                <span className="text-gold">Global Education</span>{' '}
                &amp; Career Opportunities
              </motion.h1>

              {/* Subheading */}
              <motion.p {...fadeUp(0.3)} className="text-white/75 text-lg md:text-xl leading-relaxed max-w-xl">
                Expert guidance for university admissions, scholarships, Ausbildung programs, and visa applications — trusted by{' '}
                <span className="text-gold font-semibold">10,000+ students</span> worldwide.
              </motion.p>

              {/* Trust pills */}
              <motion.div {...fadeUp(0.35)} className="flex flex-wrap gap-3">
                {['98% Visa Success Rate', '15+ Years Experience', 'ICEF Certified'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5 bg-white/10 text-white/90 text-sm px-3 py-1.5 rounded-full border border-white/10">
                    <CheckCircle className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                    {t}
                  </span>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollTo('scholarships')}
                  className="btn-primary text-base px-8 py-3.5"
                >
                  Explore Scholarships
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollTo('contact')}
                  className="btn-outline-white text-base px-8 py-3.5"
                >
                  Book Free Consultation
                </button>
              </motion.div>
            </div>

            {/* Right: World Map Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              {/* Globe container */}
              <div className="relative mx-auto w-[480px] h-[480px]">
                {/* Outer glow rings */}
                <div className="absolute inset-0 rounded-full border border-white/5" />
                <div className="absolute inset-4 rounded-full border border-white/5" />
                <div className="absolute inset-8 rounded-full border border-white/8" />

                {/* World Map SVG */}
                <svg viewBox="0 0 480 480" className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  {/* Latitude lines */}
                  <ellipse cx="240" cy="240" rx="220" ry="220" fill="none" stroke="white" strokeWidth="0.5"/>
                  <ellipse cx="240" cy="240" rx="220" ry="80" fill="none" stroke="white" strokeWidth="0.5"/>
                  <ellipse cx="240" cy="240" rx="220" ry="150" fill="none" stroke="white" strokeWidth="0.5"/>
                  <ellipse cx="240" cy="240" rx="220" ry="30" fill="none" stroke="white" strokeWidth="0.5"/>
                  {/* Longitude lines */}
                  <line x1="240" y1="20" x2="240" y2="460" stroke="white" strokeWidth="0.5"/>
                  <line x1="20" y1="240" x2="460" y2="240" stroke="white" strokeWidth="0.5"/>
                  <line x1="80" y1="60" x2="400" y2="420" stroke="white" strokeWidth="0.5"/>
                  <line x1="400" y1="60" x2="80" y2="420" stroke="white" strokeWidth="0.5"/>
                  {/* Continents simplified */}
                  <ellipse cx="240" cy="200" rx="60" ry="45" fill="white" opacity="0.15"/>
                  <ellipse cx="190" cy="250" rx="45" ry="35" fill="white" opacity="0.15"/>
                  <ellipse cx="150" cy="200" rx="35" ry="30" fill="white" opacity="0.12"/>
                  <ellipse cx="340" cy="270" rx="40" ry="50" fill="white" opacity="0.12"/>
                  <ellipse cx="360" cy="180" rx="25" ry="20" fill="white" opacity="0.1"/>
                </svg>

                {/* Destination dots */}
                {destinations.map((dest, i) => (
                  <motion.div
                    key={dest.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.12, type: 'spring' }}
                    className="absolute"
                    style={{ left: dest.x, top: dest.y, transform: 'translate(-50%,-50%)' }}
                  >
                    <div className="relative group cursor-default">
                      {/* Pulse rings */}
                      <span className="absolute inset-0 rounded-full bg-gold opacity-30 animate-ping" style={{ animationDelay: `${i * 0.4}s` }} />
                      <span className="absolute inset-0 rounded-full bg-gold opacity-20 animate-ping" style={{ animationDelay: `${i * 0.4 + 0.5}s`, animationDuration: '2.5s' }} />
                      {/* Dot */}
                      <div className="relative w-4 h-4 bg-gold rounded-full border-2 border-white shadow-gold z-10" />
                      {/* Label tooltip */}
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-navy-dark text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {dest.label} {dest.name}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Floating info cards */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 right-0 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2.5 min-w-[160px]"
                >
                  <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Visa Approved</div>
                    <div className="text-sm font-bold text-gray-900">Ahmed, 🇩🇪 Germany</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute bottom-16 left-0 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2.5 min-w-[160px]"
                >
                  <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">🏆</span>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Scholarship Won</div>
                    <div className="text-sm font-bold text-gray-900">Fatima, DAAD 2025</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="relative bg-white/5 backdrop-blur-sm border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 text-white">
                <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gold font-display">{stat.value}</div>
                  <div className="text-xs text-white/60 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
