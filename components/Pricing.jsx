import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for individuals and small projects',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      'Up to 5 projects',
      'Unlimited tasks',
      'Basic analytics',
      '1 team member',
      '7-day history',
      'Community support',
    ],
    cta: 'Start Free',
    popular: false,
    gradient: 'from-dark-400 to-dark-500',
    bgGradient: 'from-dark-100 to-dark-200 dark:from-dark-800 dark:to-dark-900',
  },
  {
    name: 'Pro',
    description: 'For growing teams that need more power',
    monthlyPrice: 15,
    annualPrice: 12,
    features: [
      'Unlimited projects',
      'Advanced AI insights',
      'Custom workflows',
      'Up to 25 team members',
      'Unlimited history',
      'Priority support',
      'SSO authentication',
      'Advanced analytics',
    ],
    cta: 'Get Started',
    popular: true,
    gradient: 'from-primary-500 to-purple-600',
    bgGradient: 'from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20',
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with advanced needs',
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'Custom integrations',
      'Dedicated success manager',
      'SLA guarantee',
      'On-premise option',
      'Advanced security',
      'Audit logs',
      'Custom contracts',
    ],
    cta: 'Contact Sales',
    popular: false,
    gradient: 'from-purple-600 to-pink-600',
    bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
  },
]

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly')

  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span className="inline-block px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800/50 text-sm font-medium text-primary-700 dark:text-primary-300 mb-4">
            Simple, Transparent Pricing
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
            Choose the plan that\'s right for <span className="gradient-text">your team</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed mb-8">
            All plans include a 14-day free trial. No credit card required.
          </p>

          <motion.div
            className="inline-flex items-center p-1 bg-white dark:bg-dark-800 rounded-xl border border-dark-200/50 dark:border-dark-700/50"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {['monthly', 'annual'].map((cycle) => (
              <motion.button
                key={cycle}
                onClick={() => setBillingCycle(cycle)}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  billingCycle === cycle
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'text-dark-600 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: billingCycle === cycle ? 10 : -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {cycle.charAt(0).toUpperCase() + cycle.slice(1)}
                {cycle === 'annual' && <span className="ml-2 text-xs px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full">Save 20%</span>}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`relative card p-8 flex flex-col ${plan.popular ? 'gradient-border scale-105 z-10 shadow-2xl' : ''}`}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {plan.popular && (
                <motion.div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary-500 to-purple-600 text-white text-xs font-bold rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 0.4 }}
                >
                  Most Popular
                </motion.div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-2">{plan.name}</h3>
                <p className="text-dark-600 dark:text-dark-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={billingCycle}
                    className="flex items-baseline gap-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-5xl font-bold text-dark-900 dark:text-white">
                      ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                    </span>
                    <span className="text-dark-500 dark:text-dark-400">/month</span>
                  </motion.div>
                </AnimatePresence>
                {billingCycle === 'annual' && plan.annualPrice > 0 && (
                  <motion.p
                    className="text-sm text-green-600 dark:text-green-400 mt-2"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    Billed annually (${plan.annualPrice * 12}/year)
                  </motion.p>
                )}
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <motion.li
                    key={feature}
                    className="flex items-start gap-3 text-dark-700 dark:text-dark-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + i * 0.05 }}
                  >
                    <motion.div
                      className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1 + i * 0.05 + 0.2 }}
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </motion.div>
                    <span className="text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white hover:from-primary-600 hover:to-purple-700 shadow-lg shadow-primary-500/25'
                    : 'bg-white dark:bg-dark-800 text-dark-900 dark:text-white border border-dark-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-700'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.4 }}
              >
                {plan.cta}
              </motion.button>

              {plan.popular && (
                <motion.p className="text-center text-xs text-dark-500 dark:text-dark-400 mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.1 + 0.5 }}>
                  14-day free trial · No credit card · Cancel anytime
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-dark-600 dark:text-dark-400 mb-4">Need a custom solution?</p>
          <motion.a href="#" className="btn-secondary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            Contact us for enterprise pricing
            <motion.svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></motion.svg>
          </motion.a>
        </motion.div>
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