"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Trophy, RotateCcw, Home, Crown, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useGame } from "@/lib/game-context"
import confetti from "canvas-confetti"

interface ResultsPageProps {
  onPlayAgain: () => void
  onHome: () => void
}

const podiumGradients = [
  "linear-gradient(135deg, hsl(45, 92%, 52%), hsl(25, 95%, 53%))",
  "linear-gradient(135deg, hsl(220, 20%, 72%), hsl(220, 15%, 58%))",
  "linear-gradient(135deg, hsl(25, 60%, 50%), hsl(25, 50%, 40%))",
]

export function ResultsPage({ onPlayAgain, onHome }: ResultsPageProps) {
  const { gameState, getTotalScores, resetGame } = useGame()
  const confettiTriggered = useRef(false)

  const totalScores = getTotalScores()
  const sortedPlayers = [...gameState.players].sort(
    (a, b) => (totalScores.get(b.id) || 0) - (totalScores.get(a.id) || 0)
  )
  const winner = sortedPlayers[0]

  useEffect(() => {
    if (confettiTriggered.current) return
    confettiTriggered.current = true

    const duration = 3500
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.65 },
        colors: ["#E8652D", "#2E9E6E", "#3B7DD8", "#D94A7B", "#E5A525"],
      })
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.65 },
        colors: ["#E8652D", "#2E9E6E", "#3B7DD8", "#D94A7B", "#E5A525"],
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [])

  const handlePlayAgain = () => {
    resetGame()
    onPlayAgain()
  }

  const handleHome = () => {
    resetGame()
    onHome()
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Winner announcement */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-24 h-24 rounded-3xl mb-5"
            style={{
              background: podiumGradients[0],
              boxShadow: "0 8px 30px hsl(45, 92%, 52%, 0.35)",
            }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.3 }}
          >
            <Trophy className="h-12 w-12 text-primary-foreground" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-3 text-balance">
            {"Partie terminee !"}
          </h1>
          {winner && (
            <motion.p
              className="text-xl font-sans text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span
                className="font-bold"
                style={{ color: winner.color }}
              >
                {winner.name}
              </span>{" "}
              remporte la partie !
            </motion.p>
          )}
        </motion.div>

        {/* Leaderboard */}
        <div className="flex flex-col gap-3 mb-10">
          {sortedPlayers.map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.15 }}
            >
              <Card
                className={`rounded-2xl border-2 overflow-hidden transition-all ${
                  i === 0 ? "border-transparent" : "border-border bg-card"
                }`}
                style={
                  i === 0
                    ? {
                        background: "linear-gradient(135deg, hsl(45, 92%, 52%, 0.08), hsl(25, 95%, 53%, 0.05))",
                        borderImage: "linear-gradient(135deg, hsl(45, 92%, 52%), hsl(25, 95%, 53%)) 1",
                        boxShadow: "0 4px 20px hsl(25, 95%, 53%, 0.15)",
                      }
                    : {}
                }
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: i < 3 ? podiumGradients[i] : "hsl(var(--muted))" }}
                  >
                    {i === 0 ? (
                      <Crown className="h-5 w-5 text-primary-foreground" />
                    ) : (
                      <span
                        className={`text-lg font-display font-bold ${
                          i < 3 ? "text-primary-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {i + 1}
                      </span>
                    )}
                  </div>
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: player.color,
                      boxShadow: i === 0 ? `0 0 10px ${player.color}60` : "none",
                    }}
                  />
                  <div className="flex-1">
                    <p className="font-display font-bold text-card-foreground">
                      {player.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-sans">
                      {player.isAI ? "Intelligence Artificielle" : "Joueur"}
                    </p>
                  </div>
                  <div className="text-right">
                    <motion.p
                      className="text-3xl font-display font-bold"
                      style={{ color: player.color }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.15, type: "spring" }}
                    >
                      {totalScores.get(player.id) || 0}
                    </motion.p>
                    <p className="text-xs text-muted-foreground font-sans">points</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Round details */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="font-display font-bold text-foreground mb-3 text-lg flex items-center gap-2">
            <Star className="h-5 w-5 text-primary" />
            {"Details des manches"}
          </h3>
          <div className="flex flex-col gap-2">
            {gameState.rounds
              .filter((r) => r.completed)
              .map((round, rIdx) => (
                <motion.div
                  key={rIdx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + rIdx * 0.08 }}
                >
                  <Card className="rounded-xl bg-muted border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-display font-bold text-foreground">
                          Manche {rIdx + 1}
                        </span>
                        <span
                          className="text-sm font-display font-bold px-2.5 py-0.5 rounded-full text-primary-foreground"
                          style={{ background: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))" }}
                        >
                          {round.letter}
                        </span>
                      </div>
                      <div className="flex gap-4 flex-wrap">
                        {gameState.players.map((player) => {
                          const playerScore = round.answers
                            .filter((a) => a.playerId === player.id && a.isValid)
                            .reduce((sum, a) => sum + a.score, 0)
                          return (
                            <span
                              key={player.id}
                              className="text-xs font-sans font-medium"
                              style={{ color: player.color }}
                            >
                              {player.name}: {playerScore} pts
                            </span>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          className="flex flex-col gap-3 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full max-w-xs">
            <Button
              size="lg"
              className="rounded-2xl btn-gradient-primary px-10 font-display w-full shine"
              onClick={handlePlayAgain}
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              Rejouer
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full max-w-xs">
            <Button
              variant="outline"
              size="lg"
              className="rounded-2xl glass-card card-glow text-foreground border-border px-10 font-sans w-full"
              onClick={handleHome}
            >
              <Home className="mr-2 h-5 w-5" />
              Accueil
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
