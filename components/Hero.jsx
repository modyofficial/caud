import { motion } from 'framer-motion'

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '2M+', label: 'Tasks Completed' },
  { value: '4.9★', label: 'Rating' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20 overflow-hidden">
      <div className="container-custom relative z-10">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800/50 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">New: AI Workspace 2.0 — Now with GPT-4 Integration</span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-balance leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="text-dark-900 dark:text-white">The Future of</span>
            <br />
            <span className="gradient-text">Productivity</span>
            <br />
            <span className="text-dark-900 dark:text-white">Is Here</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl lg:text-2xl text-dark-600 dark:text-dark-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Nebula adapts to your workflow with AI-powered automation, smart suggestions, and seamless collaboration. Join 50,000+ teams already working smarter.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.a
              href="#pricing"
              className="btn-primary text-base px-8 py-4 group"
              whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -15px rgb(14 165 233 / 0.5)' }}
              whileTap={{ scale: 0.98 }}
            >
              Start Free Trial
              <motion.svg
                className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </motion.a>
            <motion.a
              href="#product"
              className="btn-secondary text-base px-8 py-4"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Watch Demo
              <motion.svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </motion.svg>
            </motion.a>
          </motion.div>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-8 sm:gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
              >
                <span className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-white gradient-text">
                  {stat.value}
                </span>
                <span className="text-sm text-dark-500 dark:text-dark-400 mt-1 font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mt-20 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <div className="relative card gradient-border overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-purple-500/10 to-pink-500/10" />
            <div className="relative p-4 bg-dark-900/50 dark:bg-dark-950/50 rounded-xl border-b border-dark-700/50 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 px-4 py-2 bg-dark-800/50 rounded-lg text-xs text-dark-400 font-mono">
                app.nebula.workspace
              </div>
            </div>
            <div className="relative p-8 lg:p-12">
              <DashboardPreview />
            </div>
          </div>

          <motion.div
            className="absolute -bottom-10 -left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-20 -right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
        </motion.div>
      </div>
    </section>
  )
}

function DashboardPreview() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <MetricCard
          title="Tasks This Week"
          value="24"
          change="+12%"
          trend="up"
          icon={<ActivityIcon />}
        />
        <MetricCard
          title="Team Velocity"
          value="87%"
          change="+5%"
          trend="up"
          icon={<TrendingIcon />}
        />
        <MetricCard
          title="Focus Time"
          value="14.5h"
          change="-2%"
          trend="down"
          icon={<ClockIcon />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaskListCard />
        <AIInsightsCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <QuickActionCard title="New Task" icon={<PlusIcon />} />
        <QuickActionCard title="Schedule" icon={<CalendarIcon />} />
        <QuickActionCard title="Analytics" icon={<ChartIcon />} />
      </div>
    </div>
  )
}

function MetricCard({ title, value, change, trend, icon }) {
  return (
    <motion.div
      className="bg-dark-800/50 dark:bg-dark-900/50 rounded-xl p-6 border border-dark-700/50"
      whileHover={{ y: -4, borderColor: 'rgba(14, 165, 233, 0.5)' }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-dark-400 font-medium mb-2">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className="p-3 bg-primary-500/10 rounded-xl text-primary-400">
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
          {change}
        </span>
        <span className="text-xs text-dark-500">vs last week</span>
      </div>
    </motion.div>
  )
}

function TaskListCard() {
  const tasks = [
    { id: 1, title: 'Design system update', status: 'in-progress', assignee: 'Sarah' },
    { id: 2, title: 'API documentation', status: 'review', assignee: 'Mike' },
    { id: 3, title: 'Mobile responsiveness', status: 'todo', assignee: 'Emma' },
    { id: 4, title: 'Performance audit', status: 'done', assignee: 'Alex' },
  ]

  return (
    <motion.div className="bg-dark-800/50 dark:bg-dark-900/50 rounded-xl p-6 border border-dark-700/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Recent Tasks</h3>
        <span className="text-xs text-dark-400">AI Priority Sort</span>
      </div>
      <div className="space-y-3">
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            className="flex items-center justify-between p-3 bg-dark-900/50 rounded-lg border border-dark-700/30 group"
            whileHover={{ x: 4 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${
                task.status === 'done' ? 'bg-green-400' :
                task.status === 'in-progress' ? 'bg-primary-400 animate-pulse' :
                task.status === 'review' ? 'bg-yellow-400' :
                'bg-dark-500'
              }`} />
              <span className="text-sm text-dark-200">{task.title}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs px-2 py-1 rounded-full ${
                task.status === 'done' ? 'bg-green-500/20 text-green-400' :
                task.status === 'in-progress' ? 'bg-primary-500/20 text-primary-400' :
                task.status === 'review' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-dark-500/20 text-dark-400'
              }`}>
                {task.status}
              </span>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white text-xs font-medium">
                {task.assignee[0]}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function AIInsightsCard() {
  return (
    <motion.div className="bg-dark-800/50 dark:bg-dark-900/50 rounded-xl p-6 border border-dark-700/50">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
          <SparklesIcon />
        </div>
        <h3 className="text-lg font-semibold text-white">AI Insights</h3>
      </div>
      <div className="space-y-4">
        <InsightItem
          icon={<LightbulbIcon />}
          title="Optimize Sprint Planning"
          desc="AI suggests moving 3 low-priority tasks to next sprint based on team capacity"
          action="Apply"
        />
        <InsightItem
          icon={<ShieldIcon />}
          title="Risk Detected"
          desc="API documentation behind schedule — 23% chance of delay. Recommend adding reviewer"
          action="View"
        />
        <InsightItem
          icon={<ZapIcon />}
          title="Automation Opportunity"
          desc="Repetitive task 'Deploy to staging' runs 12x/week. Save 4hrs with workflow automation"
          action="Automate"
        />
      </div>
    </motion.div>
  )
}

function InsightItem({ icon, title, desc, action }) {
  return (
    <div className="flex gap-3 p-3 bg-dark-900/50 rounded-lg border border-dark-700/30">
      <div className="p-2 bg-primary-500/10 rounded-lg text-primary-400 flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="text-xs text-dark-400 mt-1">{desc}</p>
      </div>
      <button className="text-xs font-medium text-primary-400 hover:text-primary-300 px-3 py-1.5 bg-primary-500/10 rounded-lg hover:bg-primary-500/20 transition-colors flex-shrink-0">
        {action}
      </button>
    </div>
  )
}

function QuickActionCard({ title, icon }) {
  return (
    <motion.button
      className="bg-dark-800/50 dark:bg-dark-900/50 rounded-xl p-6 border border-dark-700/50 text-left group"
      whileHover={{ y: -4, borderColor: 'rgba(14, 165, 233, 0.5)', scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-3 bg-primary-500/10 rounded-xl text-primary-400 mb-4 group-hover:bg-primary-500/20 transition-colors">
        {icon}
      </div>
      <span className="text-white font-medium">{title}</span>
    </motion.button>
  )
}

function ActivityIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  )
}

function TrendingIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  )
}

function SparklesIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m10-14v4m-2-2h4m-10 10v4m0-4h4m4-4v4m-2-2h4" />
    </svg>
  )
}

function LightbulbIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )
}

function ZapIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
}