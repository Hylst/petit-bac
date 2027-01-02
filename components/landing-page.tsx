"use client"

import { motion } from "framer-motion"
import { Play, BookOpen, Settings, Moon, Sun, Mail, Zap, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useGame } from "@/lib/game-context"
import { PLAYER_COLORS } from "@/lib/game-store"

interface LandingPageProps {
  onNavigate: (page: string) => void
}

const floatingLetters = [
  { char: "A", x: 8, y: 12 },
  { char: "B", x: 85, y: 8 },
  { char: "C", x: 22, y: 75 },
  { char: "F", x: 72, y: 65 },
  { char: "M", x: 50, y: 20 },
  { char: "P", x: 15, y: 45 },
  { char: "R", x: 80, y: 40 },
  { char: "S", x: 35, y: 88 },
  { char: "T", x: 62, y: 82 },
  { char: "V", x: 92, y: 72 },
  { char: "L", x: 45, y: 55 },
  { char: "G", x: 5, y: 85 },
]

const categoryChips = [
  { label: "Animal", hue: 25 },
  { label: "Fruit", hue: 158 },
  { label: "Pays", hue: 220 },
  { label: "Ville", hue: 340 },
  { label: "Prenom", hue: 270 },
  { label: "Metier", hue: 45 },
]

export function LandingPage({ onNavigate }: LandingPageProps) {
  const { theme, toggleTheme, startGame, setMode, setPlayers, setOptions, highScores } = useGame()

  const handleQuickGame = () => {
    setMode("solo")
    setPlayers([
      { id: "p1", name: "Vous", isAI: false, color: PLAYER_COLORS[0] },
      { id: "ai", name: "IA", isAI: true, color: PLAYER_COLORS[1] },
    ])
    setOptions({ maxRounds: 2, timerSeconds: 60, bonusSpeed: true, contestationMode: false, aiDifficulty: "moyen" })
    startGame()
    onNavigate("game")
  }

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4" id="main-content" role="main">
      {/* Animated gradient background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-[0.08] blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(25, 95%, 53%), transparent 70%)",
            top: "-10%",
            right: "-10%",
          }}
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-[0.06] blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(158, 55%, 42%), transparent 70%)",
            bottom: "-5%",
            left: "-5%",
          }}
          animate={{ scale: [1, 1.15, 1], x: [0, -20, 0], y: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full opacity-[0.05] blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(220, 72%, 52%), transparent 70%)",
            top: "40%",
            left: "30%",
          }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating letters */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {floatingLetters.map((letter, i) => (
          <motion.div
            key={`${letter.char}-${i}`}
            className="absolute text-5xl md:text-7xl font-display font-bold select-none"
            style={{
              left: `${letter.x}%`,
              top: `${letter.y}%`,
              color: `hsl(${(i * 33) % 360}, 60%, ${theme === "dark" ? 25 : 82}%)`,
            }}
            animate={{
              y: [0, -15 - (i % 3) * 5, 0],
              rotate: [0, i % 2 === 0 ? 8 : -8, 0],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 4 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            {letter.char}
          </motion.div>
        ))}
      </div>

      {/* Theme toggle */}
      <motion.div
        className="absolute top-5 right-5 z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        <button
          onClick={toggleTheme}
          className="w-11 h-11 rounded-full glass-card flex items-center justify-center card-glow cursor-pointer"
          aria-label={theme === "light" ? "Activer le mode sombre" : "Activer le mode clair"}
        >
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5 text-foreground" />
            ) : (
              <Sun className="h-5 w-5 text-foreground" />
            )}
          </motion.div>
        </button>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-10 text-center max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Title */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 180, damping: 14 }}
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold text-balance leading-none tracking-tight">
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))",
              }}
            >
              Le Petit
            </span>
            <br />
            <motion.span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, hsl(158, 55%, 42%), hsl(180, 50%, 40%))",
              }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              Bac
            </motion.span>
          </h1>
          <motion.p
            className="mt-4 text-lg md:text-xl text-muted-foreground font-sans max-w-md mx-auto text-pretty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Le jeu de mots classique, en version enrichie
          </motion.p>
        </motion.div>

        {/* Category chips */}
        <motion.div
          className="flex flex-wrap justify-center gap-2.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {categoryChips.map((cat, i) => (
            <motion.span
              key={cat.label}
              className="px-4 py-1.5 rounded-full text-sm font-sans font-semibold cursor-default select-none transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, hsl(${cat.hue}, 65%, 92%), hsl(${cat.hue + 20}, 55%, 88%))`,
                color: `hsl(${cat.hue}, 65%, 35%)`,
                boxShadow: `0 2px 8px hsl(${cat.hue}, 60%, 70%, 0.2)`,
              }}
              initial={{ opacity: 0, scale: 0.7, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08, type: "spring", stiffness: 300 }}
              whileHover={{
                scale: 1.1,
                boxShadow: `0 4px 16px hsl(${cat.hue}, 60%, 60%, 0.35)`,
                y: -2,
              }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.label}
            </motion.span>
          ))}
        </motion.div>

        {/* Main buttons */}
        <motion.div
          className="flex flex-col gap-4 w-full max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              className="w-full text-lg py-7 rounded-2xl btn-gradient-primary font-display shine"
              onClick={() => onNavigate("setup")}
            >
              <Play className="mr-2.5 h-5 w-5" />
              Jouer
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="outline"
              size="lg"
              className="w-full text-lg py-7 rounded-2xl glass-card card-glow font-sans text-foreground border-border"
              onClick={handleQuickGame}
            >
              <Zap className="mr-2.5 h-5 w-5 text-accent-foreground" />
              Partie rapide
              <span className="ml-2 text-xs font-sans">2 manches, 60 s</span>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="outline"
              size="lg"
              className="w-full text-lg py-7 rounded-2xl glass-card card-glow font-sans text-foreground border-border"
              onClick={() => onNavigate("rules")}
            >
              <BookOpen className="mr-2.5 h-5 w-5 text-secondary" />
              Comment jouer
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="outline"
              size="lg"
              className="w-full text-lg py-7 rounded-2xl glass-card card-glow font-sans text-foreground border-border"
              onClick={() => onNavigate("settings")}
            >
              <Settings className="mr-2.5 h-5 w-5 text-muted-foreground" />
              {"Parametres"}
            </Button>
          </motion.div>
        </motion.div>

        {highScores.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="w-full max-w-sm mt-6 rounded-2xl glass-card card-glow border border-border p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="h-4 w-4 text-secondary" />
              <span className="font-display font-bold text-sm text-foreground">Records</span>
              <span className="ml-auto text-xs text-muted-foreground font-sans">{highScores.length} partie(s)</span>
            </div>
            <ul className="space-y-1">
              {highScores.slice(0, 3).map((h, i) => (
                <li key={`${h.date}-${i}`} className="flex items-center justify-between text-xs font-sans text-muted-foreground">
                  <span className="truncate">{i + 1}. {h.winner}</span>
                  <span className="font-bold text-foreground">{h.score} pts</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          className="flex flex-col items-center gap-2 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <p className="text-sm text-muted-foreground font-sans">
            Jouez seul, entre amis ou contre l{"'"}IA
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs text-muted-foreground/60 font-sans">
            <span>{"Cree par"}</span>
            <a
              href="mailto:geoffroy.streit@ik.me"
              className="inline-flex items-center gap-1 text-muted-foreground/80 hover:text-primary transition-colors underline-offset-2 hover:underline"
            >
              <Mail className="h-3 w-3" />
              Geoffroy Streit
            </a>
            <span className="text-muted-foreground/60">· Graphismes générés par IA</span>
          </div>
  </motion.div>
  </motion.div>
  </main>
  )
  }
