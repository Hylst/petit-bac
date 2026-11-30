"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"

interface LetterRevealProps {
  letter: string
  onComplete: () => void
}

const particles = Array.from({ length: 12 }, (_, i) => ({
  angle: (i * 30 * Math.PI) / 180,
  distance: 80 + (i % 3) * 20,
  size: 6 + (i % 4) * 2,
  hue: (i * 30) % 360,
}))

export function LetterReveal({ letter, onComplete }: LetterRevealProps) {
  useEffect(() => {
    const timeout = setTimeout(onComplete, 2500)
    return () => clearTimeout(timeout)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "hsl(var(--background) / 0.92)", backdropFilter: "blur(12px)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="relative flex flex-col items-center gap-5">
        <motion.p
          className="text-lg font-sans text-muted-foreground font-medium"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          La lettre est...
        </motion.p>

        <div className="relative">
          {/* Burst particles */}
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: `hsl(${p.hue}, 70%, 60%)`,
                left: "50%",
                top: "50%",
              }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{
                x: Math.cos(p.angle) * p.distance,
                y: Math.sin(p.angle) * p.distance,
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 0.8,
                delay: 0.6,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Letter box */}
          <motion.div
            className="w-36 h-36 md:w-44 md:h-44 rounded-3xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))",
              boxShadow: "0 10px 40px hsl(25, 95%, 53%, 0.4), 0 4px 15px hsl(0, 0%, 0%, 0.1)",
            }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 16,
              delay: 0.4,
            }}
          >
            <motion.span
              className="text-7xl md:text-8xl font-display font-bold text-primary-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {letter}
            </motion.span>
          </motion.div>
        </div>

        <motion.div
          className="flex gap-1.5 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))" }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 0.7,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
