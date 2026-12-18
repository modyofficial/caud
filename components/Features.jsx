import { motion } from 'framer-motion'

const features = [
  {
    icon: 'Brain',
    title: 'AI-Powered Automation',
    description: 'Let AI handle repetitive tasks, generate summaries, and suggest optimizations based on your team\'s patterns.',
    gradient: 'from-primary-500 to-blue-600',
    bgGradient: 'from-primary-500/10 to-blue-600/10',
    borderColor: 'border-primary-500/20',
    delay: 0.1,
  },
  {
    icon: 'Users',
    title: 'Seamless Collaboration',
    description: 'Real-time editing, smart comments, and AI-mediated conflict resolution keep everyone aligned.',
    gradient: 'from-purple-500 to-pink-600',
    bgGradient: 'from-purple-500/10 to-pink-600/10',
    borderColor: 'border-purple-500/20',
    delay: 0.2,
  },
  {
    icon: 'Zap',
    title: 'Lightning Fast',
    description: 'Built on edge infrastructure with predictive caching. Sub-50ms response times globally.',
    gradient: 'from-yellow-500 to-orange-600',
    bgGradient: 'from-yellow-500/10 to-orange-600/10',
    borderColor: 'border-yellow-500/20',
    delay: 0.3,
  },
  {
    icon: 'Shield',
    title: 'Enterprise Security',
    description: 'SOC 2 Type II, GDPR compliant, with end-to-end encryption and advanced access controls.',
    gradient: 'from-green-500 to-teal-600',
    bgGradient: 'from-green-500/10 to-teal-600/10',
    borderColor: 'border-green-500/20',
    delay: 0.4,
  },
  {
    icon: 'BarChart',
    title: 'Actionable Analytics',
    description: 'Deep insights into team velocity, bottlenecks, and productivity patterns with AI recommendations.',
    gradient: 'from-indigo-500 to-purple-600',
    bgGradient: 'from-indigo-500/10 to-purple-600/10',
    borderColor: 'border-indigo-500/20',
    delay: 0.5,
  },
  {
    icon: 'Globe',
    title: 'Global Scale',
    description: 'Deploy anywhere with multi-region support, automatic failover, and 99.99% uptime SLA.',
    gradient: 'from-red-500 to-pink-600',
    bgGradient: 'from-red-500/10 to-pink-600/10',
    borderColor: 'border-red-500/20',
    delay: 0.6,
  },
]

const icons = {
  Brain: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14c1.657 0 3-1.343 3-3V5a3 3 0 00-6 0v6c0 1.657 1.343 3 3 3z" />
    </svg>
  ),
  Users: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Zap: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Shield: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  BarChart: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Globe: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-1.343 3-3V5a3 3 0 00-6 0v6a3 3 0 006 0z" />
    </svg>
  ),
}

export default function Features() {
  return (
    <section id="features" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800/50 text-sm font-medium text-primary-700 dark:text-primary-300 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            Why Nebula
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
            Everything you need to <span className="gradient-text">work smarter</span>, not harder
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            Six powerful pillars that make Nebula the most advanced productivity platform on the market.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={`relative card p-8 ${feature.borderColor} group overflow-hidden`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: feature.delay }}
              whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: feature.bgGradient }} />
              <div className="relative z-10">
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: feature.gradient }}
                  whileHover={{ scale: 1.1, rotate: 3 }}
                  transition={{ duration: 0.3 }}
                >
                  {icons[feature.icon]()}
                </motion.div>
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: feature.gradient }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay + 0.3, duration: 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </motion.div>
    </section>
  )
}