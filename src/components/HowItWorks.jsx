import { motion } from 'framer-motion'
import {
  CalendarCheck, UserSearch, Map, FileCheck,
  Plane, HeartHandshake,
} from 'lucide-react'

const steps = [
  {
    num: 1,
    icon: CalendarCheck,
    title: 'Free Consultation',
    desc: 'Book a 30-minute call with our certified advisors. No commitment, no cost — just clear, honest guidance on your options.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    ring: 'ring-blue-200',
  },
  {
    num: 2,
    icon: UserSearch,
    title: 'Profile Assessment',
    desc: 'We evaluate your academic background, work experience, language skills, and goals to identify the best pathways for you.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    ring: 'ring-amber-200',
  },
  {
    num: 3,
    icon: Map,
    title: 'Personalized Roadmap',
    desc: 'Receive a custom plan covering university shortlist, scholarship targets, Ausbildung placements, or visa strategy.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    ring: 'ring-emerald-200',
  },
  {
    num: 4,
    icon: FileCheck,
    title: 'Application Support',
    desc: 'End-to-end guided application process — SOP writing, document review, translation, submission, and embassy appointment booking.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    ring: 'ring-purple-200',
  },
  {
    num: 5,
    icon: Plane,
    title: 'Pre-Departure Briefing',
    desc: 'Prepare for life abroad — accommodation guidance, health insurance setup, cultural orientation, and packing essentials.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    ring: 'ring-rose-200',
  },
  {
    num: 6,
    icon: HeartHandshake,
    title: 'Post-Arrival Support',
    desc: 'We don\'t stop when you land. City registration, bank account setup, university enrollment — we guide you through settling in.',
    color: 'text-navy',
    bg: 'bg-navy/5',
    ring: 'ring-navy/20',
  },
]

export default function HowItWorks() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-navy/5 text-navy font-semibold text-sm px-4 py-2 rounded-full mb-4"
          >
            <Map className="w-4 h-4 text-gold" />
            Our Process
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            How We Turn Your{' '}
            <span className="text-gold">Dream into Reality</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            A proven 6-step journey from your first conversation to settling in your new country.
          </motion.p>
        </div>

        {/* Timeline — Horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-16 left-[calc(100%/12)] right-[calc(100%/12)] h-0.5 bg-gradient-to-r from-blue-100 via-gold/30 to-navy/10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative flex flex-col items-start"
              >
                {/* Step Icon + Number */}
                <div className="flex items-center gap-4 mb-5">
                  <div className={`relative w-14 h-14 ${step.bg} ring-4 ${step.ring} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <step.icon className={`w-7 h-7 ${step.color}`} />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-navy-dark rounded-full flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">{step.num}</span>
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-dark">{step.title}</h3>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>

                {/* Mobile connector */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden w-px h-8 bg-gray-200 ml-7 mt-5" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 bg-gradient-to-br from-navy-dark to-navy rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Ready to Start Step 1?
          </h3>
          <p className="text-white/60 mb-8 max-w-md mx-auto">
            Book your free 30-minute consultation today — no commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-base px-10 py-4"
            >
              <CalendarCheck className="w-5 h-5" />
              Book Free Consultation
            </button>
            <a
              href="https://wa.me/[PHONE NUMBER]"
              className="btn-outline-white text-base px-10 py-4"
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
