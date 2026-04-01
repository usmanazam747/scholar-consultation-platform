import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Hassan',
    origin: '🇪🇬 Egypt',
    destination: '🇩🇪 Germany',
    program: 'B.Sc. Mechatronics Engineering',
    university: 'TU Munich',
    avatar: 'https://i.pravatar.cc/150?img=11',
    quote: "Scholar Solutions made my dream of studying in Germany a reality. From shortlisting TU Munich to getting my student visa approved in just 6 weeks — their guidance was impeccable. I couldn't have done it without them.",
    rating: 5,
  },
  {
    id: 2,
    name: 'Fatima Al-Zahra',
    origin: '🇵🇰 Pakistan',
    destination: '🇧🇪 Belgium',
    program: 'Erasmus Mundus — Sustainable Energy',
    university: 'KU Leuven',
    avatar: 'https://i.pravatar.cc/150?img=25',
    quote: "I applied for the Erasmus Mundus scholarship with zero idea of where to start. The team built my entire application strategy, reviewed my SOP 4 times, and helped me win a fully funded scholarship worth €48,000. Life-changing.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Samuel Adeyemi',
    origin: '🇳🇬 Nigeria',
    destination: '🇩🇪 Germany',
    program: 'Ausbildung — Healthcare Nursing',
    university: 'Frankfurt Hospital Network',
    avatar: 'https://i.pravatar.cc/150?img=33',
    quote: "The Ausbildung pathway was completely new to me. Scholar Solutions found me a training company in Frankfurt, handled my German recognition documents, and helped me get my visa. I now earn €1,050/month while I train!",
    rating: 5,
  },
  {
    id: 4,
    name: 'Aisha Mahmood',
    origin: '🇧🇩 Bangladesh',
    destination: '🇨🇦 Canada',
    program: 'M.Sc. Artificial Intelligence',
    university: 'University of Toronto',
    avatar: 'https://i.pravatar.cc/150?img=47',
    quote: "I was rejected by two other agencies before finding Scholar Solutions. They identified a funding gap in my applications, rewrote my statement of purpose, and secured me a CAD 25,000 graduate scholarship. Worth every penny.",
    rating: 5,
  },
  {
    id: 5,
    name: 'Youssef Benali',
    origin: '🇲🇦 Morocco',
    destination: '🇬🇧 United Kingdom',
    program: 'MBA — International Business',
    university: 'London School of Economics',
    avatar: 'https://i.pravatar.cc/150?img=57',
    quote: "Getting a UK student visa felt impossible with all the documentation. The Scholar Solutions visa team was extraordinary — they reviewed every single document and prepared me for the interview. Approved first attempt!",
    rating: 5,
  },
  {
    id: 6,
    name: 'Priya Sharma',
    origin: '🇮🇳 India',
    destination: '🇬🇧 United Kingdom',
    program: 'Chevening Scholar — Public Policy',
    university: 'University of Edinburgh',
    avatar: 'https://i.pravatar.cc/150?img=44',
    quote: "Winning a Chevening Scholarship seemed impossible, but my Scholar Solutions advisor helped me identify exactly how to position my leadership experience. I got in on my first application. The team is simply the best.",
    rating: 5,
  },
]

const partnerUniversities = [
  { name: 'TU Munich', abbr: 'TUM', country: '🇩🇪' },
  { name: 'Heidelberg University', abbr: 'HU', country: '🇩🇪' },
  { name: 'University of Toronto', abbr: 'UofT', country: '🇨🇦' },
  { name: 'London School of Economics', abbr: 'LSE', country: '🇬🇧' },
  { name: 'University of Melbourne', abbr: 'UoM', country: '🇦🇺' },
  { name: 'KU Leuven', abbr: 'KUL', country: '🇧🇪' },
  { name: 'McGill University', abbr: 'McGill', country: '🇨🇦' },
  { name: 'University of Edinburgh', abbr: 'UoE', country: '🇬🇧' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const prev = () => {
    setDirection(-1)
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  }

  const next = () => {
    setDirection(1)
    setCurrent((c) => (c + 1) % testimonials.length)
  }

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [])

  const t = testimonials[current]

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-navy-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gold/15 text-gold font-semibold text-sm px-4 py-2 rounded-full mb-4"
          >
            <Star className="w-4 h-4 fill-gold" />
            Student Success Stories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            10,000+ Success Stories{' '}
            <span className="text-gold">— and counting</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg"
          >
            Real students. Real results. Real transformations.
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto mb-12">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-gold mb-5 opacity-70" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-8 italic">
                "{t.quote}"
              </p>

              {/* Student info */}
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-gold/30"
                  loading="lazy"
                />
                <div>
                  <div className="font-bold text-navy-dark">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.origin} → {t.destination}</div>
                  <div className="text-sm font-medium text-navy">{t.program} · {t.university}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-navy hover:bg-gold hover:text-navy-dark transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-navy hover:bg-gold hover:text-navy-dark transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mb-16">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'bg-gold w-8' : 'bg-white/30 w-2'
              }`}
            />
          ))}
        </div>

        {/* Partner Universities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-center text-white/40 text-sm font-medium uppercase tracking-widest mb-8">
            Partner Universities & Institutions
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {partnerUniversities.map((u) => (
              <div
                key={u.name}
                className="bg-white/5 border border-white/10 rounded-xl p-3 text-center hover:bg-white/10 transition-colors cursor-default group"
              >
                <div className="text-2xl mb-1">{u.country}</div>
                <div className="text-white font-bold text-sm">{u.abbr}</div>
                <div className="text-white/40 text-[10px] leading-tight hidden group-hover:block transition-all">{u.name}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
