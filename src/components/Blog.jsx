import { motion } from 'framer-motion'
import { ArrowRight, Clock, BookOpen } from 'lucide-react'

const articles = [
  {
    id: 1,
    title: 'Top 10 Fully Funded Scholarships for 2025–2026',
    excerpt: 'Discover the most competitive and accessible fully funded scholarship programs available for international students this year, including DAAD, Chevening, and Erasmus Mundus.',
    category: 'Scholarships',
    categoryColor: 'bg-amber-50 text-amber-700',
    readTime: '8 min read',
    date: 'Mar 15, 2025',
    image: 'https://picsum.photos/seed/scholarship/600/400',
    tags: ['DAAD', 'Chevening', 'Fully Funded'],
  },
  {
    id: 2,
    title: 'Complete Guide to the German Ausbildung Visa (2025)',
    excerpt: 'Everything you need to know about applying for the German Ausbildung visa — required documents, blocked account requirements, processing times, and common rejection reasons to avoid.',
    category: 'Visa Guide',
    categoryColor: 'bg-purple-50 text-purple-700',
    readTime: '12 min read',
    date: 'Feb 28, 2025',
    image: 'https://picsum.photos/seed/germany/600/400',
    tags: ['Ausbildung', 'German Visa', 'Documents'],
  },
  {
    id: 3,
    title: 'How to Write a Winning Statement of Purpose (With Examples)',
    excerpt: 'A strong SOP can make or break your university application. Learn the proven structure, common mistakes to avoid, and see annotated examples that secured admissions at top-ranked universities.',
    category: 'Admissions',
    categoryColor: 'bg-blue-50 text-blue-700',
    readTime: '6 min read',
    date: 'Feb 10, 2025',
    image: 'https://picsum.photos/seed/writing/600/400',
    tags: ['SOP Writing', 'University Admission', 'Tips'],
  },
]

export default function Blog() {
  return (
    <section id="blog" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-navy/5 text-navy font-semibold text-sm px-4 py-2 rounded-full mb-4"
            >
              <BookOpen className="w-4 h-4 text-gold" />
              Resources & Blog
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="section-title"
            >
              Expert Insights &{' '}
              <span className="text-gold">Free Guides</span>
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="btn-outline-navy flex-shrink-0"
          >
            View All Articles
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Article Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="card-hover bg-white rounded-2xl overflow-hidden flex flex-col group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                {/* Category badge */}
                <span className={`absolute top-3 left-3 badge ${article.categoryColor} text-xs font-semibold`}>
                  {article.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                  <span>·</span>
                  <span>{article.date}</span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold text-navy-dark leading-snug mb-3 group-hover:text-navy transition-colors">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {article.tags.map((tag) => (
                    <span key={tag} className="text-[10px] bg-gray-50 border border-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <div className="flex items-center gap-1.5 text-navy font-semibold text-sm group-hover:text-gold transition-colors">
                  Read More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 bg-gradient-to-r from-navy to-navy-light rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-display text-xl font-bold text-white mb-1">Get Free Scholarship Alerts</h3>
            <p className="text-white/60 text-sm">Join 15,000+ students receiving weekly scholarship deadlines & study abroad tips.</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="form-input flex-1 md:w-64 bg-white/10 border-white/20 text-white placeholder-white/40 focus:ring-gold"
            />
            <button className="btn-primary flex-shrink-0">Subscribe</button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
