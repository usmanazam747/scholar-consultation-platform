import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, ExternalLink, Calendar, Award, ChevronDown } from 'lucide-react'

const allScholarships = [
  {
    id: 1,
    name: 'DAAD Development-Related Postgraduate Courses',
    country: 'Germany',
    flag: '🇩🇪',
    field: 'All Fields',
    level: "Master's",
    funding: 'Fully Funded',
    amount: 'Full + €850/mo stipend',
    deadline: 'Oct 31, 2025',
    urgency: 'hot',
    tags: ['Living Allowance', 'Travel Grant', 'Health Insurance'],
  },
  {
    id: 2,
    name: 'Erasmus Mundus Joint Masters',
    country: 'EU',
    flag: '🇪🇺',
    field: 'All Fields',
    level: "Master's",
    funding: 'Fully Funded',
    amount: '€1,400/mo + tuition',
    deadline: 'Jan 15, 2026',
    urgency: 'normal',
    tags: ['Multiple Countries', 'Tuition Waiver', 'Stipend'],
  },
  {
    id: 3,
    name: 'Chevening Scholarships',
    country: 'UK',
    flag: '🇬🇧',
    field: 'All Fields',
    level: "Master's",
    funding: 'Fully Funded',
    amount: 'Full tuition + living',
    deadline: 'Nov 2, 2025',
    urgency: 'hot',
    tags: ['UK Government', 'Leadership', 'Networking'],
  },
  {
    id: 4,
    name: 'Commonwealth Scholarships',
    country: 'UK',
    flag: '🇬🇧',
    field: 'All Fields',
    level: "Master's",
    funding: 'Fully Funded',
    amount: 'Full + airfare',
    deadline: 'Dec 20, 2025',
    urgency: 'normal',
    tags: ['Development Focus', 'Commonwealth Citizens'],
  },
  {
    id: 5,
    name: 'Canada Graduate Scholarships (NSERC)',
    country: 'Canada',
    flag: '🇨🇦',
    field: 'Engineering',
    level: "Master's",
    funding: 'Partial',
    amount: 'CAD 35,000/yr',
    deadline: 'Rolling',
    urgency: 'open',
    tags: ['STEM Focus', 'Research', 'Renewable'],
  },
  {
    id: 6,
    name: 'MEXT Scholarship (Japanese Government)',
    country: 'Japan',
    flag: '🇯🇵',
    field: 'All Fields',
    level: "Master's",
    funding: 'Fully Funded',
    amount: '¥143,000/mo + tuition',
    deadline: 'May 31, 2025',
    urgency: 'normal',
    tags: ['Government-Funded', 'Language Training', 'Research'],
  },
  {
    id: 7,
    name: 'Heinrich Böll Foundation Scholarships',
    country: 'Germany',
    flag: '🇩🇪',
    field: 'Arts',
    level: "Bachelor's",
    funding: 'Partial',
    amount: '€649–€934/mo',
    deadline: 'Mar 1, 2026',
    urgency: 'normal',
    tags: ['Political Science', 'Social Sciences', 'Arts'],
  },
  {
    id: 8,
    name: 'Australia Awards Scholarships',
    country: 'Australia',
    flag: '🇦🇺',
    field: 'All Fields',
    level: "Master's",
    funding: 'Fully Funded',
    amount: 'Full + AUD 28,000/yr',
    deadline: 'Apr 30, 2025',
    urgency: 'normal',
    tags: ['Australian Government', 'Development Countries'],
  },
]

const countries = ['All Countries', 'Germany', 'UK', 'Canada', 'Australia', 'EU', 'Japan']
const fields = ['All Fields', 'Engineering', 'Medicine', 'Business', 'Arts', 'IT', 'Law']
const levels = ['All Levels', "Bachelor's", "Master's", 'PhD', 'Ausbildung']
const fundingTypes = ['All Funding', 'Fully Funded', 'Partial', 'Tuition Waiver']

const urgencyColors = {
  hot: 'bg-red-50 text-red-600 border border-red-200',
  normal: 'bg-blue-50 text-blue-600 border border-blue-200',
  open: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
}
const urgencyLabels = { hot: '🔥 Closing Soon', normal: '📅 Open', open: '✅ Rolling' }

function SelectBox({ value, onChange, options, icon: Icon }) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
        <Icon className="w-4 h-4 text-gray-400" />
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="form-select pl-9 pr-8 text-sm"
      >
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </div>
    </div>
  )
}

export default function ScholarshipFinder() {
  const [country, setCountry] = useState('All Countries')
  const [field, setField] = useState('All Fields')
  const [level, setLevel] = useState('All Levels')
  const [funding, setFunding] = useState('All Funding')
  const [searched, setSearched] = useState(true)

  const filtered = allScholarships.filter((s) => {
    if (country !== 'All Countries' && s.country !== country) return false
    if (field !== 'All Fields' && s.field !== 'All Fields' && s.field !== field) return false
    if (level !== 'All Levels' && s.level !== level) return false
    if (funding !== 'All Funding' && s.funding !== funding) return false
    return true
  })

  const displayScholarships = searched ? filtered.slice(0, 6) : allScholarships.slice(0, 6)

  return (
    <section id="scholarships" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gold/10 text-amber-700 font-semibold text-sm px-4 py-2 rounded-full mb-4"
          >
            <Award className="w-4 h-4 text-gold" />
            Scholarship Database
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Find Your Perfect{' '}
            <span className="text-gold">Scholarship</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Search our database of <strong className="text-navy font-semibold">500+ scholarships</strong> across top destinations worldwide.
          </motion.p>
        </div>

        {/* Filter Widget */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-navy-dark rounded-2xl p-6 md:p-8 mb-10 shadow-navy"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            <SelectBox value={country} onChange={setCountry} options={countries} icon={Search} />
            <SelectBox value={field} onChange={setField} options={fields} icon={Filter} />
            <SelectBox value={level} onChange={setLevel} options={levels} icon={Award} />
            <SelectBox value={funding} onChange={setFunding} options={fundingTypes} icon={Filter} />
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setSearched(true)}
              className="btn-primary w-full sm:w-auto px-10 py-3.5 text-base"
            >
              <Search className="w-4 h-4" />
              Find Scholarships
            </button>
            <p className="text-white/50 text-sm">
              Showing results from our database of{' '}
              <span className="text-gold font-semibold">500+ scholarships</span>
            </p>
          </div>
        </motion.div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 text-sm">
            Showing <span className="font-semibold text-navy">{displayScholarships.length}</span> scholarships
            {country !== 'All Countries' && ` in ${country}`}
          </p>
          <button
            onClick={() => {
              setCountry('All Countries')
              setField('All Fields')
              setLevel('All Levels')
              setFunding('All Funding')
            }}
            className="text-sm text-navy font-medium hover:underline"
          >
            Clear filters
          </button>
        </div>

        {/* Scholarship Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayScholarships.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-hover bg-white border border-gray-100 rounded-2xl p-5 flex flex-col"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl">{s.flag}</span>
                  <div>
                    <div className="text-xs font-medium text-gray-400 uppercase tracking-wide">{s.country}</div>
                    <div className="text-xs font-semibold text-emerald-600">{s.level}</div>
                  </div>
                </div>
                <span className={`badge text-xs ${urgencyColors[s.urgency]}`}>
                  {urgencyLabels[s.urgency]}
                </span>
              </div>

              {/* Name */}
              <h3 className="font-semibold text-navy-dark text-sm leading-snug mb-3 flex-1">
                {s.name}
              </h3>

              {/* Amount */}
              <div className="bg-gold/8 rounded-lg px-3 py-2 mb-4">
                <div className="text-xs text-gray-400 mb-0.5">Funding Amount</div>
                <div className="text-sm font-bold text-navy">{s.amount}</div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {s.tags.map((tag) => (
                  <span key={tag} className="text-[10px] bg-gray-50 text-gray-500 border border-gray-100 px-2 py-0.5 rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Deadline & CTA */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  Deadline: <span className="font-semibold text-gray-600">{s.deadline}</span>
                </div>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-1 text-xs font-bold text-navy hover:text-gold transition-colors"
                >
                  Apply Now
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {displayScholarships.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-display text-xl font-bold text-navy-dark mb-2">No scholarships found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or contact us for personalised recommendations.</p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Get Personalised Help
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 mb-4">Can't find the right scholarship? Our experts will help you identify the best options.</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline-navy"
          >
            Get Personalised Scholarship Guidance
          </button>
        </motion.div>
      </div>
    </section>
  )
}
