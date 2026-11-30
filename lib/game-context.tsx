"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react"
import {
  type GameState,
  type GameMode,
  type GamePhase,
  type GameOptions,
  type Player,
  type Category,
  type Round,
  type PlayerAnswer,
  type AIDifficulty,
  type HighScore,
  createInitialGameState,
  getRandomLetter,
  calculateScores,
  PLAYER_COLORS,
  DEFAULT_CATEGORIES,
  loadTheme,
  persistTheme,
  loadOptions,
  persistOptions,
  loadHighScores,
  saveHighScore,
  loadCustomCategories,
  persistCustomCategories,
} from "./game-store"
import { getAIWords, validateWord } from "./dictionary"

interface GameContextType {
  gameState: GameState
  setMode: (mode: GameMode) => void
  setPlayers: (players: Player[]) => void
  setCategories: (categories: Category[]) => void
  setOptions: (opts: Partial<GameOptions>) => void
  /** @deprecated use setOptions */
  setTimer: (seconds: number) => void
  setAIDifficulty: (difficulty: AIDifficulty) => void
  startGame: () => void
  callBac: (playerId: string) => void
  submitAnswers: (playerId: string, answers: Record<string, string>, submittedAt?: number) => void
  submitAIAnswers: () => void
  validateRound: () => void
  overrideAnswerValidity: (playerId: string, categoryId: string, isValid: boolean) => void
  contestAnswer: (contesterId: string, targetPlayerId: string, categoryId: string) => void
  resolveContestation: (targetPlayerId: string, categoryId: string, overrule: boolean) => void
  nextRound: () => void
  isGameOver: () => boolean
  getCurrentRound: () => Round | null
  getTotalScores: () => Map<string, number>
  resetGame: () => void
  setPhase: (phase: GamePhase) => void
  theme: "light" | "dark"
  toggleTheme: () => void
  allCategories: Category[]
  customCategories: Category[]
  addCustomCategory: (cat: Omit<Category, "custom">) => void
  removeCustomCategory: (id: string) => void
  highScores: HighScore[]
  recordHighScore: (winner: string, score: number) => void
}

const GameContext = createContext<GameContextType | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState())
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [customCategories, setCustomCategoriesState] = useState<Category[]>([])
  const [highScores, setHighScores] = useState<HighScore[]>([])

  // Hydrate from localStorage on mount
  useEffect(() => {
    const savedTheme = loadTheme()
    setTheme(savedTheme)
    document.documentElement.classList.toggle("dark", savedTheme === "dark")

    const savedOpts = loadOptions()
    setGameState((prev) => ({
      ...prev,
      options: savedOpts,
    }))

    const savedCats = loadCustomCategories()
    setCustomCategoriesState(savedCats)

    setHighScores(loadHighScores())
  }, [])

  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories]

  // ---- Persisted setters ----

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light"
      document.documentElement.classList.toggle("dark", next === "dark")
      persistTheme(next)
      return next
    })
  }, [])

  const setOptions = useCallback((opts: Partial<GameOptions>) => {
    setGameState((prev) => {
      const next = { ...prev.options, ...opts }
      persistOptions(next)
      return { ...prev, options: next }
    })
  }, [])

  const addCustomCategory = useCallback((cat: Omit<Category, "custom">) => {
    setCustomCategoriesState((prev) => {
      const next = [...prev, { ...cat, custom: true }]
      persistCustomCategories(next)
      return next
    })
  }, [])

  const removeCustomCategory = useCallback((id: string) => {
    setCustomCategoriesState((prev) => {
      const next = prev.filter((c) => c.id !== id)
      persistCustomCategories(next)
      return next
    })
  }, [])

  const recordHighScore = useCallback(
    (winner: string, score: number) => {
      const hs: HighScore = {
        date: new Date().toISOString(),
        winner,
        score,
        mode: gameState.mode,
        rounds: gameState.rounds.length,
      }
      saveHighScore(hs)
      setHighScores(loadHighScores())
    },
    [gameState.mode, gameState.rounds.length]
  )

  // ---- Game setters ----

  const setMode = useCallback((mode: GameMode) => {
    setGameState((prev) => ({ ...prev, mode }))
  }, [])

  const setPlayers = useCallback((players: Player[]) => {
    setGameState((prev) => ({ ...prev, players }))
  }, [])

  const setCategories = useCallback((categories: Category[]) => {
    setGameState((prev) => ({ ...prev, categories }))
  }, [])

  const setTimer = useCallback((seconds: number) => {
    setOptions({ timerSeconds: seconds })
  }, [setOptions])

  const setAIDifficulty = useCallback((difficulty: AIDifficulty) => {
    setOptions({ aiDifficulty: difficulty })
  }, [setOptions])

  const setPhase = useCallback((phase: GamePhase) => {
    setGameState((prev) => ({ ...prev, phase }))
  }, [])

  // ---- Game flow ----

  const startGame = useCallback(() => {
    const letter = getRandomLetter([])
    const newRound: Round = {
      letter,
      answers: [],
      completed: false,
      startedAt: Date.now(),
    }
    setGameState((prev) => ({
      ...prev,
      isPlaying: true,
      phase: "countdown",
      rounds: [newRound],
      currentRoundIndex: 0,
      usedLetters: [letter],
    }))
  }, [])

  const callBac = useCallback((playerId: string) => {
    setGameState((prev) => {
      const rounds = [...prev.rounds]
      const currentRound = { ...rounds[prev.currentRoundIndex] }
      if (currentRound.bacCallerId) return prev // already called
      currentRound.bacCallerId = playerId
      currentRound.bacCalledAt = Date.now()
      rounds[prev.currentRoundIndex] = currentRound
      return { ...prev, rounds, phase: "reviewing" }
    })
  }, [])

  const submitAnswers = useCallback(
    (playerId: string, answers: Record<string, string>, submittedAt?: number) => {
      const ts = submittedAt ?? Date.now()
      setGameState((prev) => {
        const rounds = [...prev.rounds]
        const currentRound = { ...rounds[prev.currentRoundIndex] }
        const newAnswers = [...currentRound.answers]

        Object.entries(answers).forEach(([categoryId, word]) => {
          const existingIdx = newAnswers.findIndex(
            (a) => a.playerId === playerId && a.categoryId === categoryId
          )
          if (existingIdx >= 0) newAnswers.splice(existingIdx, 1)

          newAnswers.push({
            playerId,
            categoryId,
            word: word.trim(),
            isValid: null,
            score: 0,
            submittedAt: ts,
          })
        })

        currentRound.answers = newAnswers
        rounds[prev.currentRoundIndex] = currentRound
        return { ...prev, rounds }
      })
    },
    []
  )

  const submitAIAnswers = useCallback(() => {
    setGameState((prev) => {
      const rounds = [...prev.rounds]
      const currentRound = { ...rounds[prev.currentRoundIndex] }
      const aiPlayers = prev.players.filter((p) => p.isAI)

      aiPlayers.forEach((aiPlayer) => {
        const aiWords = getAIWords(
          prev.categories,
          currentRound.letter,
          prev.options.aiDifficulty
        )
        const newAnswers = [...currentRound.answers]

        Object.entries(aiWords).forEach(([categoryId, word]) => {
          const existingIdx = newAnswers.findIndex(
            (a) => a.playerId === aiPlayer.id && a.categoryId === categoryId
          )
          if (existingIdx >= 0) newAnswers.splice(existingIdx, 1)

          newAnswers.push({
            playerId: aiPlayer.id,
            categoryId,
            word,
            isValid: null,
            score: 0,
            submittedAt: Date.now(),
          })
        })

        currentRound.answers = newAnswers
      })

      rounds[prev.currentRoundIndex] = currentRound
      return { ...prev, rounds }
    })
  }, [])

  // OFFLINE validation
  const validateRound = useCallback(() => {
    setGameState((prev) => {
      const rounds = [...prev.rounds]
      const currentRound = { ...rounds[prev.currentRoundIndex] }

      currentRound.answers = currentRound.answers.map((answer) => {
        const isValid = validateWord(answer.word, answer.categoryId, currentRound.letter)
        return { ...answer, isValid }
      })

      currentRound.answers = currentRound.answers.map((answer) => {
        if (!answer.isValid) return { ...answer, score: 0 }
        const sameWords = currentRound.answers.filter(
          (other) =>
            other.categoryId === answer.categoryId &&
            other.playerId !== answer.playerId &&
            other.word.toLowerCase().trim() === answer.word.toLowerCase().trim() &&
            other.isValid
        )
        const base = sameWords.length > 0 ? 5 : 10
        const bonus =
          prev.options.bonusSpeed && answer.submittedAt && currentRound.startedAt
            ? (() => {
                const catAnswers = currentRound.answers.filter(
                  (o) => o.categoryId === answer.categoryId && o.isValid && o.submittedAt
                )
                const fastest = Math.min(...catAnswers.map((x) => x.submittedAt!))
                return answer.submittedAt === fastest ? 2 : 0
              })()
            : 0
        return { ...answer, score: base + bonus }
      })

      currentRound.completed = true
      rounds[prev.currentRoundIndex] = currentRound
      return { ...prev, rounds, phase: "reviewing" }
    })
  }, [])

  // ONLINE validation via IA — batch

  // Manual override
  const overrideAnswerValidity = useCallback(
    (playerId: string, categoryId: string, isValid: boolean) => {
      setGameState((prev) => {
        const rounds = [...prev.rounds]
        const currentRound = { ...rounds[prev.currentRoundIndex] }
        const answerIdx = currentRound.answers.findIndex(
          (a) => a.playerId === playerId && a.categoryId === categoryId
        )
        if (answerIdx < 0) return prev

        const updatedAnswers = [...currentRound.answers]
        updatedAnswers[answerIdx] = { ...updatedAnswers[answerIdx], isValid }

        // Recalculate scores for the whole category
        updatedAnswers.forEach((answer, idx) => {
          if (answer.categoryId !== categoryId) return
          if (!updatedAnswers[idx].isValid) {
            updatedAnswers[idx] = { ...updatedAnswers[idx], score: 0 }
          } else {
            const sameWords = updatedAnswers.filter(
              (other) =>
                other.categoryId === categoryId &&
                other.playerId !== answer.playerId &&
                other.word.toLowerCase().trim() === answer.word.toLowerCase().trim() &&
                other.isValid
            )
            updatedAnswers[idx] = { ...updatedAnswers[idx], score: sameWords.length > 0 ? 5 : 10 }
          }
        })

        currentRound.answers = updatedAnswers
        rounds[prev.currentRoundIndex] = currentRound
        return { ...prev, rounds }
      })
    },
    []
  )

  // Contestation
  const contestAnswer = useCallback(
    (contesterId: string, targetPlayerId: string, categoryId: string) => {
      setGameState((prev) => {
        const rounds = [...prev.rounds]
        const currentRound = { ...rounds[prev.currentRoundIndex] }
        const answerIdx = currentRound.answers.findIndex(
          (a) => a.playerId === targetPlayerId && a.categoryId === categoryId
        )
        if (answerIdx < 0) return prev

        const updatedAnswers = [...currentRound.answers]
        const existing = updatedAnswers[answerIdx]
        updatedAnswers[answerIdx] = {
          ...existing,
          contested: true,
          contestedBy: [...(existing.contestedBy ?? []), contesterId],
        }

        currentRound.answers = updatedAnswers
        rounds[prev.currentRoundIndex] = currentRound
        return { ...prev, rounds }
      })
    },
    []
  )

  // Résolution contestation : overrule=true → réponse invalidée ; overrule=false → contestation rejetée
  const resolveContestation = useCallback(
    (targetPlayerId: string, categoryId: string, overrule: boolean) => {
      setGameState((prev) => {
        const rounds = [...prev.rounds]
        const currentRound = { ...rounds[prev.currentRoundIndex] }
        const updatedAnswers = currentRound.answers.map((a) => {
          if (a.playerId !== targetPlayerId || a.categoryId !== categoryId) return a
          if (overrule) {
            // Réponse invalidée
            return { ...a, isValid: false, score: 0, contestResolved: true }
          } else {
            // Contestation rejetée — les contestataires perdent 5 pts
            return { ...a, contestResolved: true }
          }
        })

        // Pénalité fausse contestation
        if (!overrule) {
          const answer = updatedAnswers.find(
            (a) => a.playerId === targetPlayerId && a.categoryId === categoryId
          )
          const penaltyIds = answer?.contestedBy ?? []
          // On stocke les pénalités dans les réponses des contestataires (score négatif)
          penaltyIds.forEach((pid) => {
            const pidIdx = updatedAnswers.findIndex(
              (a) => a.playerId === pid && a.categoryId === categoryId
            )
            if (pidIdx >= 0) {
              updatedAnswers[pidIdx] = {
                ...updatedAnswers[pidIdx],
                score: (updatedAnswers[pidIdx].score || 0) - 5,
              }
            }
          })
        }

        currentRound.answers = updatedAnswers
        rounds[prev.currentRoundIndex] = currentRound
        return { ...prev, rounds }
      })
    },
    []
  )

  const isGameOver = useCallback((): boolean => {
    return gameState.rounds.filter((r) => r.completed).length >= gameState.options.maxRounds
  }, [gameState.rounds, gameState.options.maxRounds])

  const nextRound = useCallback(() => {
    setGameState((prev) => {
      const letter = getRandomLetter(prev.usedLetters)
      const newRound: Round = {
        letter,
        answers: [],
        completed: false,
        startedAt: Date.now(),
      }
      return {
        ...prev,
        rounds: [...prev.rounds, newRound],
        currentRoundIndex: prev.currentRoundIndex + 1,
        usedLetters: [...prev.usedLetters, letter],
        phase: "countdown",
      }
    })
  }, [])

  const getCurrentRound = useCallback((): Round | null => {
    if (gameState.rounds.length === 0) return null
    return gameState.rounds[gameState.currentRoundIndex] || null
  }, [gameState.rounds, gameState.currentRoundIndex])

  const getTotalScores = useCallback((): Map<string, number> => {
    const totals = new Map<string, number>()
    gameState.players.forEach((p) => totals.set(p.id, 0))

    gameState.rounds.forEach((round) => {
      if (!round.completed) return
      round.answers.forEach((answer) => {
        const current = totals.get(answer.playerId) ?? 0
        totals.set(answer.playerId, current + (answer.score ?? 0))
      })
    })

    return totals
  }, [gameState.players, gameState.rounds])

  const resetGame = useCallback(() => {
    setGameState(createInitialGameState())
  }, [])

  return (
    <GameContext.Provider
      value={{
        gameState,
        setMode,
        setPlayers,
        setCategories,
        setOptions,
        setTimer,
        setAIDifficulty,
        startGame,
        callBac,
        submitAnswers,
        submitAIAnswers,
        validateRound,
        overrideAnswerValidity,
        contestAnswer,
        resolveContestation,
        nextRound,
        isGameOver,
        getCurrentRound,
        getTotalScores,
        resetGame,
        setPhase,
        theme,
        toggleTheme,
        allCategories,
        customCategories,
        addCustomCategory,
        removeCustomCategory,
        highScores,
        recordHighScore,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) throw new Error("useGame must be used within GameProvider")
  return context
}
