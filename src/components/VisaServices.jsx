import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Check, Download, Clock, ShieldCheck, DollarSign, ArrowRight } from 'lucide-react'

const tabs = [
  {
    id: 'student',
    label: 'Student Visa',
    emoji: '🎓',
    title: 'German Student Visa',
    subtitle: 'For university admission holders',
    successRate: 96,
    processingTime: '6–8 weeks',
    price: '€75 application fee',
    color: 'bg-blue-500',
    requirements: [
      'University admission letter',
      'Valid passport (6+ months validity)',
      'Blocked account (€11,208/year minimum)',
      'Health insurance coverage',
      'Language proficiency certificate',
      'Motivation & cover letter',
      'Academic transcripts & certificates',
      'Passport-size biometric photos',
    ],
    description: 'The German student visa (National Visa Type D) is required for non-EU students planning to study in Germany for more than 90 days. Our experts ensure your application is complete and compelling.',
  },
  {
    id: 'ausbildung',
    label: 'Ausbildung Visa',
    emoji: '🔧',
    title: 'Ausbildung Training Visa',
    subtitle: 'For vocational training program holders',
    successRate: 94,
    processingTime: '8–12 weeks',
    price: '€75 application fee',
    color: 'bg-emerald-500',
    requirements: [
      'Signed Ausbildungsvertrag (training contract)',
      'Vocational school acceptance letter',
      'Blocked account (€934/month minimum)',
      'German language certificate (B1 level)',
      'Educational qualification recognition letter',
      'Valid passport',
      'Health insurance proof',
      'Clean criminal record certificate',
    ],
    description: 'The Ausbildung visa grants you the right to live and train in Germany under an approved vocational training program. A German B1 certificate is essential — we offer preparation guidance.',
  },
  {
    id: 'jobseeker',
    label: 'Job Seeker Visa',
    emoji: '💼',
    title: 'Job Seeker Visa',
    subtitle: 'For qualified professionals seeking employment',
    successRate: 89,
    processingTime: '4–6 weeks',
    price: '€75 application fee',
    color: 'bg-purple-500',
    requirements: [
      'University degree (recognized in Germany)',
      '2+ years professional experience',
      'German or English language proficiency',
      'Proof of sufficient funds (€5,000+)',
      'Accommodation confirmation in Germany',
      'CV / professional portfolio',
      'Motivation letter',
      'Valid passport',
    ],
    description: 'The German Job Seeker Visa allows qualified foreign graduates to stay in Germany for up to 6 months to find employment matching their qualifications. Act fast — spaces are limited.',
  },
  {
    id: 'family',
    label: 'Family Reunion',
    emoji: '👨‍👩‍👧',
    title: 'Family Reunion Visa',
    subtitle: 'Join your family member in Germany',
    successRate: 91,
    processingTime: '3–6 months',
    price: '€75 application fee',
    color: 'bg-rose-500',
    requirements: [
      'Sponsor\'s valid German residence permit',
      'Marriage/birth certificate (apostilled)',
      'German language certificate (A1 level)',
      'Proof of accommodation (Wohnungsgeberbescheinigung)',
      'Sponsor\'s income proof (sufficient for family)',
      'Valid passport for all family members',
      'Biometric photos',
      'Health insurance for all members',
    ],
    description: 'Reunite with your spouse, children, or dependent family members in Germany. Our team guides you through every bureaucratic step, from document apostille to embassy appointment booking.',
  },
]

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

export default function VisaServices() {
  const [activeTab, setActiveTab] = useState('student')
  const [counterStarted, setCounterStarted] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCounterStarted(true) },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const successCount = useCountUp(98, 1800, counterStarted)
  const studentsCount = useCountUp(10000, 2000, counterStarted)
  const countriesCount = useCountUp(50, 1500, counterStarted)

  const current = tabs.find((t) => t.id === activeTab)

  return (
    <section id="visa" ref={sectionRef} className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 font-semibold text-sm px-4 py-2 rounded-full mb-4"
          >
            <ShieldCheck className="w-4 h-4" />
            Visa Consultation Services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Expert Visa Guidance with{' '}
            <span className="text-gold">98% Success Rate</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            From document preparation to mock interviews, we handle every step of your visa journey.
          </motion.p>
        </div>

        {/* Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-4 mb-12"
        >
          {[
            { value: `${successCount}%`, label: 'Visa Approval Rate', icon: ShieldCheck, color: 'text-emerald-600' },
            { value: `${studentsCount.toLocaleString()}+`, label: 'Students Assisted', icon: Check, color: 'text-blue-600' },
            { value: `${countriesCount}+`, label: 'Countries Served', icon: ArrowRight, color: 'text-purple-600' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 md:p-6 text-center shadow-sm border border-gray-100">
              <div className={`font-display text-3xl md:text-4xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tab Bar */}
          <div className="flex overflow-x-auto border-b border-gray-100 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-navy border-gold bg-gold/5'
                    : 'text-gray-500 border-transparent hover:text-navy hover:bg-gray-50'
                }`}
              >
                <span>{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="p-6 md:p-8"
          >
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left: Info */}
              <div>
                <div className="flex items-start gap-4 mb-5">
                  <div className="text-4xl">{current.emoji}</div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-navy-dark mb-1">{current.title}</h3>
                    <p className="text-gray-500 text-sm">{current.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{current.description}</p>

                {/* Meta badges */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                    <div className="text-lg font-bold text-emerald-600">{current.successRate}%</div>
                    <div className="text-[10px] text-gray-400 font-medium">Success Rate</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <Clock className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                    <div className="text-xs font-bold text-blue-600 leading-tight">{current.processingTime}</div>
                    <div className="text-[10px] text-gray-400 font-medium mt-0.5">Processing</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <DollarSign className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                    <div className="text-[10px] font-bold text-amber-600 leading-tight">{current.price}</div>
                    <div className="text-[10px] text-gray-400 font-medium mt-0.5">Embassy Fee</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="btn-primary flex-1"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="btn-outline-navy flex items-center gap-2 flex-1 justify-center">
                    <Download className="w-4 h-4" />
                    Download Checklist
                  </button>
                </div>
              </div>

              {/* Right: Requirements */}
              <div>
                <h4 className="font-semibold text-navy-dark mb-4 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  Document Requirements Checklist
                </h4>
                <ul className="space-y-2.5">
                  {current.requirements.map((req, i) => (
                    <motion.li
                      key={req}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-start gap-3 bg-gray-50 rounded-xl px-4 py-3"
                    >
                      <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-600" />
                      </div>
                      <span className="text-sm text-gray-700">{req}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
