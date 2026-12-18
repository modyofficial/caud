import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "Nebula completely transformed how our team collaborates. The AI insights alone saved us 15+ hours per week. It's like having a senior PM on every project.",
    author: "Sarah Chen",
    role: "VP of Engineering at TechCorp",
    avatar: "SC",
    company: "TechCorp",
    rating: 5,
    metric: "40% faster delivery",
  },
  {
    quote: "The predictive analytics caught a major bottleneck before it happened. We shipped our biggest release on time thanks to Nebula's early warning system.",
    author: "Marcus Johnson",
    role: "Engineering Manager at StartupXYZ",
    avatar: "MJ",
    company: "StartupXYZ",
    rating: 5,
    metric: "Zero missed deadlines",
  },
  {
    quote: "Finally, a tool that understands developers. The automation handles the busywork so we can focus on what matters — writing great code.",
    author: "Emily Rodriguez",
    role: "Senior Developer at DevStudio",
    avatar: "ER",
    company: "DevStudio",
    rating: 5,
    metric: "60% less meetings",
  },
  {
    quote: "Best investment we made this year. ROI was visible within the first sprint. The team actually enjoys using it — that says everything.",
    author: "David Park",
    role: "CTO at ScaleUp Inc",
    avatar: "DP",
    company: "ScaleUp Inc",
    rating: 5,
    metric: "3x team satisfaction",
  },
  {
    quote: "The AI assistant feels like magic. It writes summaries, suggests priorities, and even drafts retrospective notes. My team loves it.",
    author: "Lisa Thompson",
    role: "Product Manager at InnovateCo",
    avatar: "LT",
    company: "InnovateCo",
    rating: 5,
    metric: "10hrs saved/week",
  },
  {
    quote: "Enterprise-grade security with startup speed. SOC2 compliant out of the box, but feels lightweight. Rare combination.",
    author: "James Wilson",
    role: "Security Lead at Fortune500",
    avatar: "JW",
    company: "Fortune500",
    rating: 5,
    metric: "SOC2 ready in days",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span className="inline-block px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800/50 text-sm font-medium text-primary-700 dark:text-primary-300 mb-4">
            Trusted by Teams
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
            Loved by <span className="gradient-text">50,000+</span> professionals
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            See what engineering leaders, product managers, and developers have to say.
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                className="card p-8 card-hover relative overflow-hidden group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <motion.svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1 + i * 0.05, duration: 0.3 }}
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </motion.svg>
                  ))}
                </div>

                <motion.p
                  className="text-lg text-dark-700 dark:text-dark-200 leading-relaxed mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  "{testimonial.quote}"
                </motion.p>

                <motion.div
                  className="flex items-center gap-4 pb-6 border-b border-dark-200/50 dark:border-dark-700/50 mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg"
                    whileHover={{ scale: 1.1, rotate: 3 }}
                  >
                    {testimonial.avatar}
                  </motion.div>
                  <div>
                    <p className="font-semibold text-dark-900 dark:text-white">{testimonial.author}</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">{testimonial.role}</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  <span className="text-xs px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full font-medium">
                    {testimonial.company}
                  </span>
                  <span className="text-sm font-semibold text-dark-900 dark:text-white bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1 rounded-full">
                    {testimonial.metric}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {[
            { value: '50K+', label: 'Active Users' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '2M+', label: 'Tasks Completed' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <p className="text-4xl sm:text-5xl font-bold gradient-text mb-2">{stat.value}</p>
              <p className="text-dark-600 dark:text-dark-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute top-20 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -left-40 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      </motion.div>
    </section>
  )
}