import { motion } from 'framer-motion'
import {
  GraduationCap, Award, Wrench, FileText,
  ArrowRight, Check,
} from 'lucide-react'

const services = [
  {
    icon: GraduationCap,
    title: 'University Admissions Consulting',
    description: 'End-to-end application support — shortlisting universities, SOP writing, document prep, and submission tracking.',
    cta: 'Explore Admissions',
    href: 'contact',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-500',
    accent: '#3B82F6',
    bullets: [
      'University shortlisting & matching',
      'Statement of Purpose (SOP) writing',
      'Recommendation letter guidance',
      'Application tracking & follow-up',
      'Interview preparation',
    ],
  },
  {
    icon: Award,
    title: 'Scholarship Guidance',
    description: 'Identify and apply for fully-funded scholarships — DAAD, Erasmus+, Chevening, Commonwealth, STEM scholarships, and more.',
    cta: 'Find Scholarships',
    href: 'scholarships',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-500',
    accent: '#F59E0B',
    bullets: [
      'Scholarship eligibility assessment',
      'DAAD, Erasmus+, Chevening support',
      'Personal statement coaching',
      'Document checklist & review',
      'Deadline management',
    ],
  },
  {
    icon: Wrench,
    title: 'Ausbildung Programs (Germany)',
    description: "Germany's dual vocational training system — find recognized companies, prepare applications, and navigate the recognition process.",
    cta: 'Discover Ausbildung',
    href: 'ausbildung',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-500',
    accent: '#10B981',
    bullets: [
      'Company placement assistance',
      'German language preparation',
      'Credential recognition support',
      'Ausbildung visa guidance',
      'Pre-departure orientation',
    ],
  },
  {
    icon: FileText,
    title: 'Visa Consultation',
    description: 'Student visas, Ausbildung visas, job seeker visas, and settlement permits — expert document review and mock interview prep.',
    cta: 'Visa Services',
    href: 'visa',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-500',
    accent: '#8B5CF6',
    bullets: [
      'Student & Ausbildung visa applications',
      'Job seeker & settlement visas',
      'Document verification & review',
      'Mock interview preparation',
      '98% visa approval track record',
    ],
  },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: 'easeOut' },
  }),
}

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-navy/5 text-navy font-semibold text-sm px-4 py-2 rounded-full mb-4"
          >
            <Award className="w-4 h-4 text-gold" />
            Our Core Services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title mb-4"
          >
            Everything You Need to{' '}
            <span className="text-gold">Succeed Abroad</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="section-subtitle"
          >
            From your first application to landing at your destination, we guide you every step of the way.
          </motion.p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className={`card-hover bg-white rounded-2xl border-t-4 ${service.border} p-6 lg:p-8 flex flex-col`}
            >
              {/* Icon & Title */}
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-12 h-12 ${service.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <service.icon className={`w-6 h-6 ${service.color}`} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-dark leading-tight mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>

              {/* Bullet list */}
              <ul className="space-y-2 mb-6 flex-1">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => scrollTo(service.href)}
                className="group inline-flex items-center gap-2 font-semibold text-sm transition-colors"
                style={{ color: service.accent }}
              >
                {service.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Trust badges strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { label: 'ICEF Certified Agency', emoji: '✅' },
            { label: 'DAAD Info Partner', emoji: '🎓' },
            { label: 'ISO 9001 Certified', emoji: '🏅' },
            { label: 'NAFSA Member', emoji: '🌐' },
            { label: 'Google ★★★★★ 4.9', emoji: '⭐' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-600 shadow-sm"
            >
              <span>{badge.emoji}</span>
              {badge.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
