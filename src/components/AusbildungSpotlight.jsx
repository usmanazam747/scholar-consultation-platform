import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Wrench, Euro, TrendingUp, BookOpen, Clock, Home, X, Check, ChevronRight,
  Stethoscope, Monitor, Settings, Hotel, Zap, Truck,
} from 'lucide-react'

const benefits = [
  { icon: Euro, label: 'Earn While You Learn', desc: '€800–€1,200/month salary' },
  { icon: BookOpen, label: 'No Tuition Fees', desc: 'Fully funded training program' },
  { icon: TrendingUp, label: 'Path to Permanent Residency', desc: 'After completing training' },
  { icon: Clock, label: '3-Year Program', desc: 'Structured dual training' },
  { icon: Home, label: 'Accommodation Support', desc: 'Company-assisted housing' },
  { icon: Wrench, label: 'Hands-On Training', desc: 'Work & study simultaneously' },
]

const fields = [
  { icon: Stethoscope, name: 'Healthcare & Nursing', jobs: 'Pflegefachmann/-frau', color: 'text-red-500', bg: 'bg-red-50', demand: 'Very High' },
  { icon: Monitor, name: 'Information Technology', jobs: 'Fachinformatiker/in', color: 'text-blue-500', bg: 'bg-blue-50', demand: 'High' },
  { icon: Settings, name: 'Mechatronics', jobs: 'Mechatroniker/in', color: 'text-gray-600', bg: 'bg-gray-50', demand: 'High' },
  { icon: Hotel, name: 'Hospitality & Tourism', jobs: 'Hotelfachmann/-frau', color: 'text-amber-500', bg: 'bg-amber-50', demand: 'Medium' },
  { icon: Zap, name: 'Electrical Engineering', jobs: 'Elektroniker/in', color: 'text-yellow-500', bg: 'bg-yellow-50', demand: 'Very High' },
  { icon: Truck, name: 'Logistics & Supply', jobs: 'Fachkraft für Lagerlogistik', color: 'text-emerald-500', bg: 'bg-emerald-50', demand: 'High' },
]

const steps = [
  { num: '01', title: 'Apply with Us', desc: 'Submit your profile and choose your preferred field and region in Germany.' },
  { num: '02', title: 'Get Placed', desc: 'We match you with a recognized German company offering Ausbildung contracts.' },
  { num: '03', title: 'Train & Earn', desc: 'Work 3–4 days/week at the company and attend vocational school 1–2 days.' },
  { num: '04', title: 'Residency Path', desc: 'After completion, convert to a skilled worker visa and apply for permanent residence.' },
]

const quizQuestions = [
  { q: 'Are you between 18 and 35 years old?', key: 'age' },
  { q: 'Have you completed at least 10 years of education (secondary school or above)?', key: 'edu' },
  { q: 'Do you have basic German language skills (A1/A2 level or willing to learn)?', key: 'lang' },
  { q: 'Are you interested in hands-on, practical career training?', key: 'practical' },
  { q: 'Are you ready to live and work in Germany for 3+ years?', key: 'commit' },
]

export default function AusbildungSpotlight() {
  const [modalOpen, setModalOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)

  const handleAnswer = (key, val) => {
    const newAnswers = { ...answers, [key]: val }
    setAnswers(newAnswers)
    if (step < quizQuestions.length - 1) {
      setStep(step + 1)
    } else {
      const yesCount = Object.values(newAnswers).filter(Boolean).length
      setResult(yesCount >= 4 ? 'eligible' : yesCount >= 2 ? 'partial' : 'ineligible')
    }
  }

  const resetQuiz = () => {
    setStep(0)
    setAnswers({})
    setResult(null)
  }

  return (
    <section id="ausbildung" className="py-20 md:py-28 bg-navy-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gold/15 text-gold font-semibold text-sm px-4 py-2 rounded-full mb-4"
          >
            <Wrench className="w-4 h-4" />
            German Vocational Training
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            Start Your Career in Germany with{' '}
            <span className="text-gold">Ausbildung</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed"
          >
            Germany's world-renowned dual vocational training system — work, earn, and study your way to a permanent career and residency.
          </motion.p>
        </div>

        {/* 4-Step Process */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-5"
            >
              {i < steps.length - 1 && (
                <ChevronRight className="absolute -right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/40 hidden lg:block z-10" />
              )}
              <div className="text-4xl font-display font-bold text-gold/20 mb-3">{s.num}</div>
              <h3 className="font-semibold text-white text-base mb-2">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {benefits.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-start gap-3"
            >
              <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <b.icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <div className="text-white text-sm font-semibold mb-0.5">{b.label}</div>
                <div className="text-white/50 text-xs">{b.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Top Fields */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h3 className="font-display text-2xl font-bold text-white text-center mb-8">
            Top Ausbildung Fields
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {fields.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-xl p-4 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-default group"
              >
                <div className={`w-11 h-11 ${f.bg} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <div className="text-navy-dark text-xs font-bold leading-tight mb-1.5">{f.name}</div>
                <div className="text-gray-400 text-[10px] mb-2">{f.jobs}</div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  f.demand === 'Very High' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {f.demand} Demand
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button
            onClick={() => { setModalOpen(true); resetQuiz() }}
            className="btn-primary text-base px-10 py-4"
          >
            Check Your Eligibility
            <ChevronRight className="w-5 h-5" />
          </button>
          <p className="text-white/40 text-sm mt-3">Takes only 2 minutes • Free & confidential</p>
        </motion.div>
      </div>

      {/* Eligibility Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-navy-dark px-6 py-5 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Ausbildung Eligibility Check</h3>
                  {!result && <p className="text-white/50 text-xs mt-0.5">Question {step + 1} of {quizQuestions.length}</p>}
                </div>
                <button onClick={() => setModalOpen(false)} className="text-white/50 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Bar */}
              {!result && (
                <div className="h-1 bg-gray-100">
                  <motion.div
                    className="h-full bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: `${((step + 1) / quizQuestions.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}

              {/* Modal Body */}
              <div className="p-6">
                {!result ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="text-navy-dark font-semibold text-lg mb-8 leading-snug">
                        {quizQuestions[step].q}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => handleAnswer(quizQuestions[step].key, true)}
                          className="py-4 rounded-xl border-2 border-emerald-200 bg-emerald-50 text-emerald-700 font-bold text-lg hover:bg-emerald-100 transition-colors"
                        >
                          ✅ Yes
                        </button>
                        <button
                          onClick={() => handleAnswer(quizQuestions[step].key, false)}
                          className="py-4 rounded-xl border-2 border-red-200 bg-red-50 text-red-700 font-bold text-lg hover:bg-red-100 transition-colors"
                        >
                          ❌ No
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                  >
                    {result === 'eligible' && (
                      <>
                        <div className="text-5xl mb-4">🎉</div>
                        <h4 className="font-display text-2xl font-bold text-navy-dark mb-2">Great News!</h4>
                        <p className="text-gray-500 mb-6">You appear to be eligible for Ausbildung programs in Germany. Book a free consultation to get started!</p>
                        <button
                          onClick={() => { setModalOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                          className="btn-primary w-full mb-3"
                        >
                          Book Free Consultation
                        </button>
                      </>
                    )}
                    {result === 'partial' && (
                      <>
                        <div className="text-5xl mb-4">📋</div>
                        <h4 className="font-display text-2xl font-bold text-navy-dark mb-2">You May Qualify</h4>
                        <p className="text-gray-500 mb-6">Some eligibility gaps exist, but our experts can help you prepare. Let's discuss your options.</p>
                        <button
                          onClick={() => { setModalOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                          className="btn-primary w-full mb-3"
                        >
                          Talk to an Advisor
                        </button>
                      </>
                    )}
                    {result === 'ineligible' && (
                      <>
                        <div className="text-5xl mb-4">💡</div>
                        <h4 className="font-display text-2xl font-bold text-navy-dark mb-2">Let's Find Alternatives</h4>
                        <p className="text-gray-500 mb-6">Ausbildung may not be the right fit right now, but we have other programs that may suit you perfectly.</p>
                        <button
                          onClick={() => { setModalOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                          className="btn-primary w-full mb-3"
                        >
                          Explore Other Options
                        </button>
                      </>
                    )}
                    <button onClick={resetQuiz} className="text-sm text-gray-400 hover:text-navy transition-colors">
                      Retake Quiz
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
