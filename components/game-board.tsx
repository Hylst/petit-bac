"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { loadMuted, playSound } from "@/lib/sound"
import { motion, AnimatePresence } from "framer-motion"
import {
  Send,
  Clock,
  Trophy,
  CheckCircle2,
  XCircle,
  ThumbsUp,
  ThumbsDown,
  Zap,
  Flag,
  ChevronRight,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useGame } from "@/lib/game-context"
import { LetterReveal } from "@/components/letter-reveal"
import { PlayerScoreBar } from "@/components/player-score-bar"
import { ContestationPanel } from "@/components/contestation-panel"

interface GameBoardProps {
  onFinish: () => void
}

type BoardPhase = "countdown" | "playing" | "submitted" | "validating" | "reviewing"

export function GameBoard({ onFinish }: GameBoardProps) {
  const {
    gameState,
    getCurrentRound,
    submitAnswers,
    submitAIAnswers,
    validateRound,
    nextRound,
    getTotalScores,
    overrideAnswerValidity,
    callBac,
    isGameOver,
  } = useGame()

  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [timeLeft, setTimeLeft] = useState(gameState.options.timerSeconds)
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0)
  const [showLetterReveal, setShowLetterReveal] = useState(true)
  const [boardPhase, setBoardPhase] = useState<BoardPhase>("countdown")
  const [countdown, setCountdown] = useState(3)
  const [showContestation, setShowContestation] = useState(false)
  const [bacCalled, setBacCalled] = useState(false)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const submitRef = useRef<() => void>(() => {})

  const round = getCurrentRound()
  const humanPlayers = gameState.players.filter((p) => !p.isAI)
  const currentPlayer = humanPlayers[currentPlayerIndex]
  const timerSeconds = gameState.options.timerSeconds
  const maxRounds = gameState.options.maxRounds
  const completedRounds = gameState.rounds.filter((r) => r.completed).length
  const currentRoundNumber = gameState.currentRoundIndex + 1

  // ---------- SUBMIT HANDLER ----------
  const handleSubmitCurrent = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    playSound("submit")
    if (!currentPlayer) return

    submitAnswers(currentPlayer.id, answers, Date.now())
    setAnswers({})

    if (currentPlayerIndex < humanPlayers.length - 1) {
      setCurrentPlayerIndex((prev) => prev + 1)
      setTimeLeft(timerSeconds)
    } else {
      setBoardPhase("submitted")
      if (gameState.mode === "solo") submitAIAnswers()
      setBoardPhase("validating")

      validateRound()
      setBoardPhase("reviewing")
    }
  }, [
    currentPlayer, currentPlayerIndex, humanPlayers.length, answers,
    timerSeconds, gameState.mode, submitAnswers, submitAIAnswers,
    validateRound,
  ])

  submitRef.current = handleSubmitCurrent

  // ---------- BAC! HANDLER ----------
  const handleBac = useCallback(() => {
    if (bacCalled) return
    playSound("bac")
    setBacCalled(true)
    if (timerRef.current) clearInterval(timerRef.current)
    if (currentPlayer) callBac(currentPlayer.id)
    // Auto-submit for all remaining players
    handleSubmitCurrent()
  }, [bacCalled, currentPlayer, callBac, handleSubmitCurrent])

  // ---------- COUNTDOWN 3-2-1 ----------
  useEffect(() => {
    if (!showLetterReveal) return
    playSound("reveal")
    // reset countdown when letter is shown
    setCountdown(3)
  }, [showLetterReveal])

  const handleLetterRevealed = useCallback(() => {
    setShowLetterReveal(false)
    setBoardPhase("countdown")
    setCountdown(3)

    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current!)
          setBoardPhase("playing")
          setTimeout(() => inputRefs.current[0]?.focus(), 100)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => { if (countdownRef.current) clearInterval(countdownRef.current) }
  }, [])

  // ---------- TIMER ----------
  useEffect(() => {
    if (boardPhase !== "playing") return
    setTimeLeft(timerSeconds)

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          submitRef.current()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [boardPhase, currentPlayerIndex, gameState.currentRoundIndex, timerSeconds])

  // Sons : chargement du mode muet et tic-tac des cinq dernieres secondes.
  useEffect(() => { loadMuted() }, [])
  useEffect(() => {
    if (boardPhase === "playing" && timeLeft > 0 && timeLeft <= 5) playSound("tick")
  }, [boardPhase, timeLeft])
  useEffect(() => {
    if (boardPhase === "reviewing") playSound("success")
  }, [boardPhase])

  // ---------- NEXT ROUND / FINISH ----------
  const handleNextRound = () => {
    if (isGameOver()) {
      onFinish()
      return
    }
    nextRound()
    setCurrentPlayerIndex(0)
    setAnswers({})
    setBoardPhase("countdown")
    setShowLetterReveal(true)
    setBacCalled(false)
    setTimeLeft(timerSeconds)
    setShowContestation(false)
  }

  if (!round) return null

  const totalScores = getTotalScores()
  const formatTime = (s: number) => {
    const min = Math.floor(s / 60)
    const sec = s % 60
    return `${min}:${sec.toString().padStart(2, "0")}`
  }

  const timerPercent = (timeLeft / timerSeconds) * 100
  const timerUrgent = timeLeft <= 10
  const timerWarning = timeLeft <= 30

  const isLastRound = currentRoundNumber >= maxRounds

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-3xl mx-auto">

        {/* Score bar */}
        <PlayerScoreBar
          players={gameState.players}
          scores={totalScores}
          currentPlayerId={boardPhase === "playing" ? currentPlayer?.id : undefined}
          roundNumber={currentRoundNumber}
          maxRounds={maxRounds}
        />

        {/* Letter reveal overlay */}
        <AnimatePresence>
          {showLetterReveal && (
            <LetterReveal letter={round.letter} onComplete={handleLetterRevealed} />
          )}
        </AnimatePresence>

        {/* ---------- COUNTDOWN 3-2-1 ---------- */}
        <AnimatePresence>
          {boardPhase === "countdown" && !showLetterReveal && (
            <motion.div
              key="countdown"
              className="fixed inset-0 z-40 flex items-center justify-center"
              style={{ background: "hsl(var(--background) / 0.9)", backdropFilter: "blur(8px)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={countdown}
                  initial={{ scale: 2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center gap-4"
                >
                  <span
                    className="text-9xl font-display font-bold"
                    style={{ color: countdown === 1 ? "hsl(25, 95%, 53%)" : "hsl(var(--foreground))" }}
                  >
                    {countdown > 0 ? countdown : "GO !"}
                  </span>
                  <p className="text-muted-foreground font-sans text-lg">Prêt ?</p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------- PLAYING ---------- */}
        {boardPhase === "playing" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* Letter + timer + player */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-display font-bold text-primary-foreground shine"
                  style={{
                    background: timerUrgent
                      ? "linear-gradient(135deg, hsl(0, 80%, 55%), hsl(20, 90%, 50%))"
                      : "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))",
                  }}
                  animate={timerUrgent ? {
                    boxShadow: [
                      "0 4px 20px hsl(0, 80%, 58%, 0.4)",
                      "0 4px 35px hsl(0, 80%, 58%, 0.7)",
                      "0 4px 20px hsl(0, 80%, 58%, 0.4)",
                    ],
                  } : { boxShadow: "0 4px 20px hsl(25, 95%, 53%, 0.3)" }}
                  transition={timerUrgent ? { duration: 0.7, repeat: Infinity } : {}}
                >
                  {round.letter}
                </motion.div>

                {currentPlayer && (
                  <div>
                    <p className="text-xs text-muted-foreground font-sans uppercase tracking-wide">
                      Au tour de
                    </p>
                    <p className="text-lg font-display font-bold" style={{ color: currentPlayer.color }}>
                      {currentPlayer.name}
                    </p>
                  </div>
                )}
              </div>

              {/* Timer */}
              <div className="flex flex-col items-end gap-1">
                <div className={`flex items-center gap-2 text-2xl font-display font-bold transition-colors ${
                  timerUrgent ? "text-destructive" : timerWarning ? "text-primary" : "text-foreground"
                } ${timerUrgent ? "timer-pulse" : ""}`}>
                  <Clock className="h-5 w-5" />
                  {formatTime(timeLeft)}
                </div>
                <div className="w-28 h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: timerUrgent
                        ? "hsl(0, 80%, 58%)"
                        : timerWarning
                          ? "linear-gradient(90deg, hsl(25, 95%, 53%), hsl(45, 92%, 52%))"
                          : "linear-gradient(90deg, hsl(158, 55%, 42%), hsl(180, 50%, 40%))",
                    }}
                    animate={{ width: `${timerPercent}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                {/* Round progress */}
                <p className="text-xs text-muted-foreground font-sans">
                  Manche {currentRoundNumber} / {maxRounds}
                </p>
              </div>
            </div>

            {/* Category inputs */}
            <div className="flex flex-col gap-3">
              {gameState.categories.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Card className="rounded-2xl border-border bg-card overflow-hidden card-glow input-glow transition-all duration-200">
                    <CardContent className="flex items-center gap-3 p-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-all duration-300"
                        style={{
                          background: answers[cat.id]
                            ? "linear-gradient(135deg, hsl(158, 55%, 42%), hsl(180, 50%, 40%))"
                            : "hsl(var(--muted))",
                        }}
                      >
                        <span className={answers[cat.id] ? "brightness-0 invert" : ""}>{cat.emoji}</span>
                      </div>
                      <div className="flex-1">
                        <label
                          htmlFor={`input-${cat.id}`}
                          className="text-xs text-muted-foreground font-sans block mb-0.5 uppercase tracking-wide"
                        >
                          {cat.name}
                        </label>
                        <Input
                          id={`input-${cat.id}`}
                          ref={(el) => { inputRefs.current[i] = el }}
                          value={answers[cat.id] || ""}
                          onChange={(e) =>
                            setAnswers((prev) => ({ ...prev, [cat.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Tab" || (e.key === "Enter" && i < gameState.categories.length - 1)) {
                              e.preventDefault()
                              inputRefs.current[i + 1]?.focus()
                            } else if (e.key === "Enter" && i === gameState.categories.length - 1) {
                              handleSubmitCurrent()
                            }
                          }}
                          placeholder={`Un mot en ${round.letter}...`}
                          className="border-0 bg-transparent text-card-foreground font-sans text-base p-0 h-auto focus-visible:ring-0 placeholder:text-muted-foreground/40"
                          autoComplete="off"
                        />
                      </div>
                      {answers[cat.id] && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-secondary" />
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Action buttons: Submit + BAC! */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {/* BAC! button — only if multiple human players */}
              {humanPlayers.length > 1 && currentPlayerIndex === 0 && (
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-2xl border-2 px-8 font-display font-bold text-lg"
                    style={{
                      borderColor: "hsl(45, 92%, 52%)",
                      color: "hsl(45, 92%, 45%)",
                      background: "hsl(45, 92%, 52%, 0.08)",
                    }}
                    onClick={handleBac}
                    disabled={bacCalled}
                    aria-label="Crier Bac pour arrêter le timer"
                  >
                    <Flag className="mr-2 h-5 w-5" />
                    BAC !
                  </Button>
                </motion.div>
              )}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="rounded-2xl btn-gradient-primary px-10 font-display shine"
                  onClick={handleSubmitCurrent}
                >
                  <Send className="mr-2.5 h-5 w-5" />
                  Valider
                </Button>
              </motion.div>
            </div>

            {/* Keyboard hint */}
            <p className="text-center text-xs text-muted-foreground font-sans mt-3">
              Tab / Entrée pour naviguer entre les catégories
            </p>
          </motion.div>
        )}

        {/* ---------- VALIDATING ---------- */}
        {boardPhase === "validating" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 gap-5"
          >
            <motion.div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 className="h-9 w-9 text-white" />
            </motion.div>
            <div className="text-center">
              <p className="text-xl font-display font-bold text-foreground">
                "Vérification des réponses…"
              </p>
              <p className="text-sm text-muted-foreground font-sans mt-1">
                "Comparaison avec le dictionnaire"
              </p>
            </div>
          </motion.div>
        )}

        {/* ---------- REVIEWING ---------- */}
        {boardPhase === "reviewing" && round.completed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shine"
                  style={{ background: "linear-gradient(135deg, hsl(45, 92%, 52%), hsl(25, 95%, 53%))" }}
                >
                  <Trophy className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground">
                    Résultats — Manche {currentRoundNumber}
                  </h2>
                  <p className="text-xs text-muted-foreground font-sans">
                    "Validé par le dictionnaire — corrigez si besoin"
                  </p>
                </div>
              </div>
              {/* Round dots */}
              <div className="flex gap-1.5">
                {Array.from({ length: maxRounds }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full transition-all"
                    style={{
                      background: i < completedRounds
                        ? "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))"
                        : i === completedRounds - 1
                          ? "hsl(158, 55%, 42%)"
                          : "hsl(var(--muted))",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Answers per category */}
            <div className="flex flex-col gap-3">
              {gameState.categories.map((cat, catIdx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: catIdx * 0.05 }}
                >
                  <Card className="rounded-2xl border-border bg-card overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-base">{cat.emoji}</span>
                        <span className="font-display font-bold text-card-foreground text-sm">
                          {cat.name}
                        </span>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {gameState.players.map((player) => {
                          const answer = round.answers.find(
                            (a) => a.playerId === player.id && a.categoryId === cat.id
                          )
                          const hasWord = !!answer?.word?.trim()

                          return (
                            <div key={player.id} className="flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <div
                                  className="w-3 h-3 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: player.color }}
                                />
                                <span className="text-sm font-sans text-muted-foreground">
                                  {player.name}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                {/* Bonus speed indicator */}
                                {answer?.isValid && gameState.options.bonusSpeed && answer.score > (
                                  round.answers.filter(
                                    (a) => a.categoryId === cat.id && a.isValid &&
                                    normalize_safe(a.word) !== normalize_safe(answer.word)
                                  ).length > 0 ? 5 : 10
                                ) && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="flex items-center gap-0.5 text-xs font-display font-bold text-amber-500"
                                    title="Bonus vitesse +2"
                                  >
                                    <Zap className="h-3 w-3" />
                                  </motion.div>
                                )}

                                <span className={`text-sm font-sans font-medium ${
                                  answer?.isValid
                                    ? "text-secondary"
                                    : hasWord
                                      ? "text-destructive line-through opacity-70"
                                      : "text-muted-foreground italic"
                                }`}>
                                  {answer?.word || "—"}
                                </span>

                                {answer && hasWord && (
                                  <>
                                    {answer.isValid
                                      ? <CheckCircle2 className="h-4 w-4 text-secondary flex-shrink-0" />
                                      : <XCircle className="h-4 w-4 text-destructive flex-shrink-0" />
                                    }

                                    {/* Manual override for offline */}
                                    {!player.isAI && (
                                      <div className="flex gap-1">
                                        <button
                                          className={`p-1 rounded-md transition-colors ${
                                            answer.isValid
                                              ? "bg-secondary/20 text-secondary"
                                              : "bg-muted text-muted-foreground hover:bg-secondary/10 hover:text-secondary"
                                          }`}
                                          onClick={() => overrideAnswerValidity(player.id, cat.id, true)}
                                          aria-label="Accepter"
                                        >
                                          <ThumbsUp className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                          className={`p-1 rounded-md transition-colors ${
                                            !answer.isValid
                                              ? "bg-destructive/20 text-destructive"
                                              : "bg-muted text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                          }`}
                                          onClick={() => overrideAnswerValidity(player.id, cat.id, false)}
                                          aria-label="Refuser"
                                        >
                                          <ThumbsDown className="h-3.5 w-3.5" />
                                        </button>
                                      </div>
                                    )}

                                    <motion.span
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      className={`text-xs font-display font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                                        answer.isValid
                                          ? "bg-secondary/15 text-secondary"
                                          : "bg-destructive/15 text-destructive"
                                      }`}
                                    >
                                      {answer.isValid ? `+${answer.score}` : "0"}
                                    </motion.span>
                                  </>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Contestation panel (mode contestation) */}
            {gameState.options.contestationMode && showContestation && (
              <ContestationPanel onDone={() => setShowContestation(false)} />
            )}

            {/* Next / Finish */}
            <div className="mt-6 flex justify-center">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className={`rounded-2xl px-12 font-display shine ${
                    isLastRound ? "btn-gradient-secondary" : "btn-gradient-primary"
                  }`}
                  onClick={() => {
                    if (gameState.options.contestationMode && !showContestation && humanPlayers.length > 1) {
                      setShowContestation(true)
                    } else {
                      isGameOver() ? onFinish() : handleNextRound()
                    }
                  }}
                >
                  {isGameOver() ? (
                    <>
                      <Trophy className="mr-2.5 h-5 w-5" />
                      Voir les résultats
                    </>
                  ) : (
                    <>
                      <ChevronRight className="mr-2.5 h-5 w-5" />
                      Manche suivante
                    </>
                  )}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

// Utility — safe normalize without importing to avoid circular deps
function normalize_safe(w?: string): string {
  if (!w) return ""
  return w.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}
