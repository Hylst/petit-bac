"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShieldAlert, ThumbsUp, ThumbsDown, Timer, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useGame } from "@/lib/game-context"

interface ContestationPanelProps {
  onDone: () => void
}

interface ContestItem {
  targetPlayerId: string
  categoryId: string
  word: string
  targetPlayerName: string
  targetPlayerColor: string
  categoryName: string
  categoryEmoji: string
}

const VOTE_TIMEOUT = 15 // secondes pour voter

export function ContestationPanel({ onDone }: ContestationPanelProps) {
  const { gameState, getCurrentRound, contestAnswer, resolveContestation } = useGame()
  const round = getCurrentRound()
  const humanPlayers = gameState.players.filter((p) => !p.isAI)

  const [timeLeft, setTimeLeft] = useState(VOTE_TIMEOUT)
  const [votes, setVotes] = useState<Record<string, Record<string, "contest" | "accept">>>({})
  const [resolved, setResolved] = useState(false)

  if (!round) return null

  // Build list of contestable answers (valid human answers only)
  const contestableItems: ContestItem[] = []
  humanPlayers.forEach((player) => {
    gameState.categories.forEach((cat) => {
      const answer = round.answers.find(
        (a) => a.playerId === player.id && a.categoryId === cat.id && a.isValid && a.word?.trim()
      )
      if (answer) {
        contestableItems.push({
          targetPlayerId: player.id,
          categoryId: cat.id,
          word: answer.word,
          targetPlayerName: player.name,
          targetPlayerColor: player.color,
          categoryName: cat.name,
          categoryEmoji: cat.emoji,
        })
      }
    })
  })

  // Timer
  useEffect(() => {
    if (resolved) return
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          handleResolveAll()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [resolved])

  const handleVote = (
    voterId: string,
    targetPlayerId: string,
    categoryId: string,
    vote: "contest" | "accept"
  ) => {
    const key = `${targetPlayerId}:${categoryId}`
    setVotes((prev) => ({
      ...prev,
      [voterId]: { ...(prev[voterId] ?? {}), [key]: vote },
    }))
  }

  const handleResolveAll = useCallback(() => {
    if (resolved) return
    setResolved(true)

    contestableItems.forEach((item) => {
      const key = `${item.targetPlayerId}:${item.categoryId}`
      const contestVotes = humanPlayers.filter(
        (p) => p.id !== item.targetPlayerId && votes[p.id]?.[key] === "contest"
      ).length

      const totalVoters = humanPlayers.filter((p) => p.id !== item.targetPlayerId).length
      const majority = Math.ceil(totalVoters / 2)

      if (contestVotes >= majority) {
        // Réponse invalidée
        resolveContestation(item.targetPlayerId, item.categoryId, true)
        // Marquer les contestataires
        humanPlayers
          .filter((p) => p.id !== item.targetPlayerId && votes[p.id]?.[key] === "contest")
          .forEach((p) => contestAnswer(p.id, item.targetPlayerId, item.categoryId))
      } else if (contestVotes > 0) {
        // Contestation rejetée — pénalité pour les contestataires
        resolveContestation(item.targetPlayerId, item.categoryId, false)
      }
    })

    setTimeout(onDone, 1200)
  }, [resolved, contestableItems, humanPlayers, votes, resolveContestation, contestAnswer, onDone])

  const timerPercent = (timeLeft / VOTE_TIMEOUT) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="mt-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(0, 80%, 58%))" }}
          >
            <ShieldAlert className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-foreground">Phase de contestation</h3>
            <p className="text-xs text-muted-foreground font-sans">
              Contestez les réponses douteuses — {VOTE_TIMEOUT}s pour voter
            </p>
          </div>
        </div>

        {/* Countdown ring */}
        <div className="relative w-12 h-12">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18" cy="18" r="15.9"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="3"
            />
            <circle
              cx="18" cy="18" r="15.9"
              fill="none"
              stroke="hsl(25, 95%, 53%)"
              strokeWidth="3"
              strokeDasharray="100"
              strokeDashoffset={100 - timerPercent}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 0.3s ease" }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-display font-bold text-foreground">
            {timeLeft}
          </span>
        </div>
      </div>

      {resolved ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-3 py-8"
        >
          <CheckCircle2 className="h-12 w-12 text-secondary" />
          <p className="font-display font-bold text-foreground text-lg">Contestations résolues</p>
        </motion.div>
      ) : contestableItems.length === 0 ? (
        <p className="text-center text-muted-foreground font-sans py-6 text-sm">
          Aucune réponse à contester.
        </p>
      ) : (
        <>
          <div className="flex flex-col gap-3">
            {contestableItems.map((item, idx) => {
              const key = `${item.targetPlayerId}:${item.categoryId}`

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06 }}
                >
                  <Card className="rounded-2xl border-border bg-card">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-base">{item.categoryEmoji}</span>
                            <span className="text-xs text-muted-foreground font-sans uppercase tracking-wide">
                              {item.categoryName}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div
                              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: item.targetPlayerColor }}
                            />
                            <span className="font-sans font-medium text-card-foreground">
                              {item.targetPlayerName}
                            </span>
                            <span className="text-sm text-muted-foreground">→</span>
                            <span
                              className="font-display font-bold text-base"
                              style={{ color: item.targetPlayerColor }}
                            >
                              {item.word}
                            </span>
                          </div>
                        </div>

                        {/* Votes from other human players */}
                        <div className="flex flex-col gap-2">
                          {humanPlayers
                            .filter((p) => p.id !== item.targetPlayerId)
                            .map((voter) => {
                              const vote = votes[voter.id]?.[key]
                              return (
                                <div key={voter.id} className="flex items-center gap-1.5">
                                  <span className="text-xs text-muted-foreground font-sans w-16 truncate">
                                    {voter.name}
                                  </span>
                                  <div className="flex gap-1">
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.9 }}
                                      className={`p-1.5 rounded-lg transition-all ${
                                        vote === "accept"
                                          ? "bg-secondary/25 text-secondary ring-1 ring-secondary/40"
                                          : "bg-muted text-muted-foreground hover:bg-secondary/10 hover:text-secondary"
                                      }`}
                                      onClick={() => handleVote(voter.id, item.targetPlayerId, item.categoryId, "accept")}
                                      aria-label={`${voter.name} accepte`}
                                    >
                                      <ThumbsUp className="h-3.5 w-3.5" />
                                    </motion.button>
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.9 }}
                                      className={`p-1.5 rounded-lg transition-all ${
                                        vote === "contest"
                                          ? "bg-destructive/25 text-destructive ring-1 ring-destructive/40"
                                          : "bg-muted text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                      }`}
                                      onClick={() => handleVote(voter.id, item.targetPlayerId, item.categoryId, "contest")}
                                      aria-label={`${voter.name} conteste`}
                                    >
                                      <ThumbsDown className="h-3.5 w-3.5" />
                                    </motion.button>
                                  </div>
                                </div>
                              )
                            })}
                        </div>
                      </div>

                      {/* Vote tally */}
                      {humanPlayers.filter((p) => p.id !== item.targetPlayerId).some(
                        (p) => votes[p.id]?.[key]
                      ) && (
                        <div className="mt-2 flex items-center gap-3 text-xs font-sans text-muted-foreground">
                          <Timer className="h-3 w-3" />
                          <span>
                            {humanPlayers.filter(
                              (p) => p.id !== item.targetPlayerId && votes[p.id]?.[key] === "contest"
                            ).length}{" "}
                            contestation(s) /{" "}
                            {humanPlayers.filter(
                              (p) => p.id !== item.targetPlayerId && votes[p.id]?.[key] === "accept"
                            ).length}{" "}
                            acceptation(s)
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-5 flex justify-center">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                className="rounded-2xl btn-gradient-primary px-10 font-display"
                onClick={handleResolveAll}
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Terminer les contestations
              </Button>
            </motion.div>
          </div>

          <p className="text-center text-xs text-muted-foreground font-sans mt-3">
            Majorité requise pour invalider. Fausse contestation = −5 pts.
          </p>
        </>
      )}
    </motion.div>
  )
}
