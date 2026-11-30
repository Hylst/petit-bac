"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { GameProvider } from "@/lib/game-context"
import { LandingPage } from "@/components/landing-page"
import { GameSetup } from "@/components/game-setup"
import { GameBoard } from "@/components/game-board"
import { ResultsPage } from "@/components/results-page"
import { RulesPage } from "@/components/rules-page"
import { SettingsPage } from "@/components/settings-page"

type Page = "home" | "setup" | "rules" | "settings" | "game" | "results"

const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.99,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>("home")

  return (
    <main className="min-h-screen bg-background">
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[999] focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:outline-none"
      >
        Aller au contenu principal
      </a>
      <AnimatePresence mode="wait">
        {currentPage === "home" && (
          <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <LandingPage onNavigate={(page) => setCurrentPage(page as Page)} />
          </motion.div>
        )}

        {currentPage === "setup" && (
          <motion.div key="setup" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <GameSetup
              onBack={() => setCurrentPage("home")}
              onStart={() => setCurrentPage("game")}
            />
          </motion.div>
        )}

        {currentPage === "rules" && (
          <motion.div key="rules" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <RulesPage onBack={() => setCurrentPage("home")} />
          </motion.div>
        )}

        {currentPage === "settings" && (
          <motion.div key="settings" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <SettingsPage onBack={() => setCurrentPage("home")} />
          </motion.div>
        )}

        {currentPage === "game" && (
          <motion.div key="game" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <GameBoard onFinish={() => setCurrentPage("results")} />
          </motion.div>
        )}

        {currentPage === "results" && (
          <motion.div key="results" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <ResultsPage
              onPlayAgain={() => setCurrentPage("setup")}
              onHome={() => setCurrentPage("home")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default function HomePage() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  )
}
