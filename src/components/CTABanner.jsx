import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, CheckCircle, Shield, Clock, Award } from 'lucide-react'

const trustBadges = [
  { icon: Award, label: 'ISO Certified' },
  { icon: Shield, label: 'ICEF Accredited' },
  { icon: Clock, label: '15 Years Experience' },
  { icon: CheckCircle, label: '98% Success Rate' },
]

export default function CTABanner() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section className="py-20 md:py-28 bg-navy-dark relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="15" cy="15" r="1" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <div className="inline-flex items-center gap-2 bg-gold/15 text-gold font-semibold text-sm px-4 py-2 rounded-full mb-6">
            <Mail className="w-4 h-4" />
            Free Expert Consultation
          </div>

          {/* Headline */}
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Ready to Begin{' '}
            <span className="text-gold">Your Journey?</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Get a <strong className="text-white">free 30-minute consultation</strong> with our certified education advisors. No obligation, just honest guidance.
          </p>

          {/* Email Form */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-10">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-gray-900 placeholder-gray-400 border-0 focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-shrink-0 px-8 py-3.5 disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Booking...
                  </span>
                ) : (
                  <>
                    Book Now
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl px-6 py-4 max-w-lg mx-auto mb-10"
            >
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">
                Thanks! Our advisor will reach out to{' '}
                <span className="font-bold text-white">{email}</span> within 24 hours.
              </p>
            </motion.div>
          )}

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-5">
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-white/50 text-sm">
                <b.icon className="w-4 h-4 text-gold/70" />
                {b.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
