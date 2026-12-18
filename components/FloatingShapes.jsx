import { motion } from 'framer-motion'

export default function FloatingShapes() {
  const shapes = [
    { size: 80, top: '10%', left: '5%', delay: 0, duration: 20, color: 'primary' },
    { size: 120, top: '20%', right: '8%', delay: 2, duration: 25, color: 'purple' },
    { size: 60, top: '50%', left: '3%', delay: 4, duration: 18, color: 'pink' },
    { size: 100, bottom: '15%', right: '5%', delay: 1, duration: 22, color: 'primary' },
    { size: 140, bottom: '30%', left: '10%', delay: 3, duration: 28, color: 'purple' },
    { size: 80, top: '60%', right: '15%', delay: 5, duration: 15, color: 'pink' },
    { size: 40, top: '30%', left: '20%', delay: 0.5, duration: 12, color: 'primary' },
    { size: 60, bottom: '40%', right: '20%', delay: 2.5, duration: 16, color: 'purple' },
    { size: 30, top: '70%', left: '15%', delay: 1.5, duration: 10, color: 'pink' },
    { size: 50, bottom: '20%', right: '30%', delay: 3.5, duration: 14, color: 'primary' },
  ]

  const colors = {
    primary: 'from-primary-500/20 to-primary-400/10',
    purple: 'from-purple-500/20 to-purple-400/10',
    pink: 'from-pink-500/20 to-pink-400/10',
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Large blur orbs */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.6, 0.3],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.7, 0.4],
          x: [0, -25, 0],
          y: [0, 15, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-primary-500/5 to-pink-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Floating geometric shapes */}
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute rounded-xl"
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            bottom: shape.bottom,
            left: shape.left,
            right: shape.right,
            background: `linear-gradient(135deg, ${colors[shape.color]})`,
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 100, 0],
            y: [0, (Math.random() - 0.5) * 100, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
            borderRadius: ['20%', '50%', '30%', '70%', '20%'],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: shape.delay,
          }}
        />
      ))}

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.02]" aria-hidden="true" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />
    </div>
  )
}