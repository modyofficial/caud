import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutIcon },
  { id: 'tasks', label: 'Tasks', icon: CheckSquareIcon },
  { id: 'analytics', label: 'Analytics', icon: BarChartIcon },
  { id: 'ai', label: 'AI Assistant', icon: SparklesIcon },
]

const tabContent = {
  dashboard: (
    <DashboardView />
  ),
  tasks: (
    <TasksView />
  ),
  analytics: (
    <AnalyticsView />
  ),
  ai: (
    <AIView />
  ),
}

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <section id="product" className="section-padding relative overflow-hidden bg-gradient-to-b from-white to-dark-50 dark:from-dark-950 dark:to-dark-900">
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
          >
            Product Tour
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
            Experience Nebula in <span className="gradient-text">action</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            Explore our interactive demo to see how Nebula transforms your workflow.
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className="card gradient-border overflow-hidden">
            <div className="p-4 bg-dark-900/50 dark:bg-dark-950/50 rounded-t-xl border-b border-dark-700/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 px-4 py-2 bg-dark-800/50 rounded-lg text-xs text-dark-400 font-mono">
                  app.nebula.workspace
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ThemeIndicator />
                <motion.button
                  className="p-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 text-dark-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FullscreenIcon />
                </motion.button>
              </div>
            </div>

            <div className="p-6 bg-dark-100/50 dark:bg-dark-900/50 border-b border-dark-200/50 dark:border-dark-800/50">
              <div className="flex items-center gap-2 overflow-x-auto pb-2" role="tablist">
                {tabs.map((tab, index) => (
                  <motion.button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-controls={`${tab.id}-panel`}
                    id={`${tab.id}-tab`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-white dark:bg-dark-800 text-dark-900 dark:text-white shadow-lg'
                        : 'text-dark-500 dark:text-dark-400 hover:text-dark-700 dark:hover:text-dark-200 hover:bg-dark-200/50 dark:hover:bg-dark-700/50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="relative min-h-[500px] p-6 lg:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  id={`${activeTab}-panel`}
                  role="tabpanel"
                  aria-labelledby={`${activeTab}-tab`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  {tabContent[activeTab]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>
      </div>
    </section>
  )
}

function ThemeIndicator() {
  return (
    <div className="flex items-center gap-1.5 p-1.5 bg-dark-800/50 rounded-lg">
      <span className="text-xs text-dark-500">Theme:</span>
      <div className="flex gap-1">
        <div className="w-2.5 h-2.5 rounded bg-white border border-dark-200" title="Light" />
        <div className="w-2.5 h-2.5 rounded bg-dark-800 border border-dark-700" title="Dark" />
        <div className="w-2.5 h-2.5 rounded bg-gradient-to-r from-primary-500 to-purple-500" title="Auto" />
      </div>
    </div>
  )
}

function DashboardView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <motion.div className="lg:col-span-2 space-y-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200/50 dark:border-dark-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-dark-900 dark:text-white">Project Overview</h3>
            <span className="text-xs px-2 py-1 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full">Live</span>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              {['Total Tasks', 'In Progress', 'Completed', 'Blocked', 'Velocity', 'Burn Rate'].map((label, i) => (
                <motion.div key={label} className="bg-dark-50 dark:bg-dark-900 rounded-lg p-4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                  <p className="text-xs text-dark-500 dark:text-dark-400 mb-1">{label}</p>
                  <p className="text-2xl font-bold text-dark-900 dark:text-white">{['156', '23', '112', '4', '87%', '12.3/day'][i]}</p>
                </motion.div>
              ))}
            </div>
            <div className="h-48 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-lg flex items-center justify-center">
              <span className="text-dark-400 text-sm">📈 Velocity Chart (Animated)</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200/50 dark:border-dark-700/50">
          <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { user: 'Sarah Chen', action: 'completed', task: 'Design system v2.1', time: '2m ago' },
              { user: 'Mike Torres', action: 'started', task: 'API rate limiting', time: '15m ago' },
              { user: 'Emma Wilson', action: 'commented', task: 'Mobile nav redesign', time: '1h ago' },
              { user: 'Alex Kumar', action: 'merged', task: 'PR #247 - Auth refactor', time: '3h ago' },
            ].map((activity, i) => (
              <motion.div key={i} className="flex items-center gap-4 p-3 bg-dark-50 dark:bg-dark-900 rounded-lg" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
                  {activity.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-dark-900 dark:text-white">
                    <span className="font-medium">{activity.user}</span> {' '}
                    <span className="text-primary-600 dark:text-primary-400">{activity.action}</span> {' '}
                    <span className="font-medium">{activity.task}</span>
                  </p>
                </div>
                <span className="text-xs text-dark-400">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div className="space-y-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200/50 dark:border-dark-700/50">
          <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {['Create Task', 'New Sprint', 'Invite Team', 'View Reports', 'Settings'].map((action, i) => (
              <motion.button key={action} className="w-full text-left p-3 rounded-lg bg-dark-50 dark:bg-dark-900 hover:bg-primary-50 dark:hover:bg-primary-900/20 border border-dark-200/50 dark:border-dark-700/50 hover:border-primary-200 dark:hover:border-primary-800 transition-all flex items-center gap-3" whileHover={{ x: 4 }} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="p-2 bg-primary-500/10 rounded-lg text-primary-600 dark:text-primary-400">
                  <PlusIcon />
                </div>
                <span className="text-sm font-medium text-dark-700 dark:text-dark-300">{action}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200/50 dark:border-dark-700/50">
          <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4">Team Status</h3>
          <div className="space-y-4">
            {[
              { name: 'Sarah Chen', role: 'Design Lead', status: 'active', avatar: 'SC' },
              { name: 'Mike Torres', role: 'Backend', status: 'active', avatar: 'MT' },
              { name: 'Emma Wilson', role: 'Frontend', status: 'away', avatar: 'EW' },
              { name: 'Alex Kumar', role: 'DevOps', status: 'busy', avatar: 'AK' },
            ].map((member, i) => (
              <motion.div key={i} className="flex items-center gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
                    {member.avatar}
                  </div>
                  <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-dark-950 ${member.status === 'active' ? 'bg-green-400' : member.status === 'away' ? 'bg-yellow-400' : 'bg-red-400'}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-dark-900 dark:text-white">{member.name}</p>
                  <p className="text-xs text-dark-500 dark:text-dark-400">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function TasksView() {
  const columns = [
    { id: 'backlog', title: 'Backlog', color: 'bg-dark-400', tasks: ['User research', 'Competitor analysis', 'Feature requests'] },
    { id: 'todo', title: 'To Do', color: 'bg-blue-500', tasks: ['Setup CI/CD', 'Write tests', 'Update docs'] },
    { id: 'progress', title: 'In Progress', color: 'bg-primary-500', tasks: ['Auth redesign', 'API optimization'] },
    { id: 'review', title: 'Code Review', color: 'bg-purple-500', tasks: ['PR #247', 'PR #248'] },
    { id: 'done', title: 'Done', color: 'bg-green-500', tasks: ['Bug fixes', 'Deploy v2.1'] },
  ]

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 h-full">
      {columns.map((column, colIndex) => (
        <motion.div
          key={column.id}
          className="flex-shrink-0 w-72 bg-white dark:bg-dark-800 rounded-xl p-4 border border-dark-200/50 dark:border-dark-700/50 min-h-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: colIndex * 0.05 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-dark-900 dark:text-white">{column.title}</h3>
            <span className="text-xs px-2 py-1 bg-dark-100 dark:bg-dark-900 rounded-full text-dark-600 dark:text-dark-400">{column.tasks.length}</span>
          </div>
          <div className="space-y-3 min-h-[300px]">
            {column.tasks.map((task, taskIndex) => (
              <motion.div
                key={task}
                className="p-3 bg-dark-50 dark:bg-dark-900 rounded-lg border border-dark-200/50 dark:border-dark-700/50 cursor-pointer group"
                whileHover={{ x: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: colIndex * 0.05 + taskIndex * 0.03 }}
              >
                <div className="w-2 h-2 rounded-full mb-2" style={{ background: column.color }} />
                <p className="text-sm font-medium text-dark-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{task}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-purple-500" />
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                </div>
              </motion.div>
            ))}
          </div>
          <motion.button className="w-full mt-4 p-2 text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <PlusIcon className="w-4 h-4" />
            Add task
          </motion.button>
        </motion.div>
      ))}
    </div>
  )
}

function AnalyticsView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <motion.div className="bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200/50 dark:border-dark-700/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-6">Team Velocity</h3>
        <div className="h-80 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-lg flex items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="velocityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M20,150 Q80,80 140,120 T260,60 T380,90"
              stroke="#0ea5e9"
              strokeWidth="3"
              fill="url(#velocityGradient)"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20,170 Q80,120 140,140 T260,100 T380,110"
              stroke="#8b5cf6"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="5,5"
            />
          </svg>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-dark-500">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </div>
      </motion.div>

      <motion.div className="bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200/50 dark:border-dark-700/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-6">Distribution</h3>
        <div className="h-80 flex items-end justify-around px-4">
          {[
            { label: 'Mon', value: 65, color: 'bg-primary-500' },
            { label: 'Tue', value: 80, color: 'bg-primary-400' },
            { label: 'Wed', value: 70, color: 'bg-primary-500' },
            { label: 'Thu', value: 90, color: 'bg-purple-500' },
            { label: 'Fri', value: 85, color: 'bg-purple-400' },
            { label: 'Sat', value: 40, color: 'bg-primary-300' },
            { label: 'Sun', value: 30, color: 'bg-primary-200' },
          ].map((day, i) => (
            <motion.div key={day.label} className="flex flex-col items-center gap-2" initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ delay: i * 0.05, duration: 0.5 }}>
              <div className="w-12 rounded-t" style={{ height: `${day.value}%`, background: `linear-gradient(to top, ${day.color.replace('bg-', '')}, ${day.color.replace('500', '400').replace('400', '300')})` }} />
              <span className="text-xs text-dark-500">{day.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div className="lg:col-span-2 bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200/50 dark:border-dark-700/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-6">Key Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Cycle Time', value: '2.3 days', change: '-0.5', trend: 'down' },
            { label: 'Lead Time', value: '4.1 days', change: '-0.8', trend: 'down' },
            { label: 'Throughput', value: '23/week', change: '+3', trend: 'up' },
            { label: 'WIP Limit', value: '12', change: '0', trend: 'neutral' },
          ].map((metric, i) => (
            <motion.div key={metric.label} className="p-4 bg-dark-50 dark:bg-dark-900 rounded-xl border border-dark-200/50 dark:border-dark-700/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <p className="text-sm text-dark-500 dark:text-dark-400 mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-dark-900 dark:text-white mb-2">{metric.value}</p>
              <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-500' : metric.trend === 'down' ? 'text-green-500' : 'text-dark-400'}`}>
                {metric.change} vs last month
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function AIView() {
  const messages = [
    { role: 'assistant', content: '👋 Hi! I\'m Nebula AI. How can I help you today?' },
    { role: 'user', content: 'Can you summarize this sprint\'s progress?' },
    { role: 'assistant', content: 'Absolutely! Here\'s your sprint summary:\n\n✅ **Completed:** 12 tasks (34 story points)\n🔄 **In Progress:** 3 tasks (8 story points)\n📋 **Backlog:** 5 tasks (15 story points)\n\n**Velocity:** 34 pts (target: 30) — Great job!\n**Blockers:** 1 — API rate limiting needs review\n\n**AI Insight:** Consider moving "Mobile responsiveness" to next sprint — team capacity at 92%.\n\nWant me to create a retrospective template?' },
  ]

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${msg.role === 'user' ? 'bg-primary-600 text-white rounded-br-md' : 'bg-dark-100 dark:bg-dark-800 text-dark-900 dark:text-white rounded-bl-md'}`}>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="p-4 border-t border-dark-200/50 dark:border-dark-700/50">
        <div className="flex items-center gap-3">
          <motion.button className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 text-dark-500 dark:text-dark-400 transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <PaperclipIcon />
          </motion.button>
          <motion.button className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 text-dark-500 dark:text-dark-400 transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <MicIcon />
          </motion.button>
          <input type="text" placeholder="Ask Nebula AI..." className="flex-1 px-4 py-3 bg-dark-100 dark:bg-dark-800 border border-dark-200/50 dark:border-dark-700/50 rounded-xl text-dark-900 dark:text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
          <motion.button className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <SendIcon />
          </motion.button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {['Summarize sprint', 'Find blockers', 'Suggest priorities', 'Generate report'].map((suggestion, i) => (
            <motion.button key={suggestion} className="px-3 py-1.5 text-xs bg-dark-100 dark:bg-dark-800 border border-dark-200/50 dark:border-dark-700/50 rounded-full text-dark-600 dark:text-dark-400 hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.05 }}>
              {suggestion}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}

function LayoutIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
}

function CheckSquareIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
}

function BarChartIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
}

function SparklesIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m10-14v4m-2-2h4m-10 10v4m0-4h4m4-4v4m-2-2h4" /></svg>
}

function PlusIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
}

function FullscreenIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
}

function PaperclipIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486l6.415-6.585a4 4 0 00-5.656-5.656z" /></svg>
}

function MicIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
}

function SendIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
}