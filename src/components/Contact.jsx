import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import {
  Phone, Mail, MapPin, MessageCircle,
  Linkedin, Facebook, Instagram, Youtube,
  Send, CheckCircle, ArrowRight,
} from 'lucide-react'

const services = [
  'University Admissions',
  'Scholarship Guidance',
  'Ausbildung Programs',
  'Student Visa',
  'Ausbildung Visa',
  'Job Seeker Visa',
  'Family Reunion Visa',
  'Other',
]

const contactInfo = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '[PHONE NUMBER]',
    sub: 'Mon–Sat, 9AM–7PM (PKT/WAT)',
    href: 'tel:[PHONE NUMBER]',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat Instantly',
    sub: 'Available 24/7 for urgent queries',
    href: 'https://wa.me/[PHONE NUMBER]',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: '[EMAIL ADDRESS]',
    sub: 'Reply within 4 business hours',
    href: 'mailto:[EMAIL ADDRESS]',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    icon: MapPin,
    label: 'Office Address',
    value: '[OFFICE ADDRESS]',
    sub: 'Also offices in Frankfurt & Lagos',
    href: '#',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
]

const socials = [
  { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
  { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
  { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  { icon: MessageCircle, href: '#', label: 'WhatsApp', color: 'hover:bg-emerald-600' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = (data) => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      reset()
    }, 1500)
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-navy/5 text-navy font-semibold text-sm px-4 py-2 rounded-full mb-4"
          >
            <Mail className="w-4 h-4 text-gold" />
            Get in Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Let's Start Your{' '}
            <span className="text-gold">Journey Together</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Fill out the form or reach us directly. Our advisors respond within 4 hours on business days.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Left: Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-gold/30 hover:shadow-md transition-all duration-200 bg-white group"
              >
                <div className={`w-11 h-11 ${info.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <info.icon className={`w-5 h-5 ${info.color}`} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium mb-0.5">{info.label}</div>
                  <div className="font-semibold text-navy-dark text-sm group-hover:text-navy transition-colors">{info.value}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{info.sub}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gold ml-auto self-center transition-colors" />
              </motion.a>
            ))}

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden border border-gray-100 h-36 bg-gray-100 flex items-center justify-center"
            >
              <div className="text-center text-gray-400">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-navy/30" />
                <p className="text-xs font-medium">Google Maps — [OFFICE ADDRESS]</p>
              </div>
            </motion.div>

            {/* Social links */}
            <div>
              <p className="text-sm font-semibold text-gray-400 mb-3">Follow us</p>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className={`w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 ${s.color} hover:text-white transition-all duration-200`}
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 bg-emerald-50 rounded-2xl border border-emerald-100">
                <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
                <h3 className="font-display text-2xl font-bold text-navy-dark mb-2">Message Sent!</h3>
                <p className="text-gray-500 mb-6 max-w-sm">
                  Thank you for reaching out. One of our advisors will contact you within 4 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-primary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      placeholder="Your full name"
                      className={`form-input ${errors.name ? 'border-red-300 focus:ring-red-400' : ''}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                    <input
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                      })}
                      type="email"
                      placeholder="you@example.com"
                      className={`form-input ${errors.email ? 'border-red-300 focus:ring-red-400' : ''}`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone / WhatsApp</label>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="+1 234 567 890"
                      className="form-input"
                    />
                  </div>

                  {/* Country of Origin */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Country of Origin *</label>
                    <input
                      {...register('country', { required: 'Country is required' })}
                      placeholder="e.g. Pakistan, Nigeria, Egypt"
                      className={`form-input ${errors.country ? 'border-red-300 focus:ring-red-400' : ''}`}
                    />
                    {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                  </div>
                </div>

                {/* Service of Interest */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Service of Interest *</label>
                  <div className="relative">
                    <select
                      {...register('service', { required: 'Please select a service' })}
                      className={`form-select pr-10 ${errors.service ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select a service...</option>
                      {services.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Message *</label>
                  <textarea
                    {...register('message', { required: 'Message is required', minLength: { value: 20, message: 'At least 20 characters' } })}
                    rows={4}
                    placeholder="Tell us about your goals, current education level, target country, and timeline..."
                    className={`form-input resize-none ${errors.message ? 'border-red-300 focus:ring-red-400' : ''}`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                {/* Privacy note */}
                <p className="text-xs text-gray-400">
                  By submitting, you agree to our{' '}
                  <a href="#" className="text-navy underline">Privacy Policy</a>. We never share your data.
                </p>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 text-base disabled:opacity-70"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending Message...
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message — Get Free Advice
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
