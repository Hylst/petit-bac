"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Users,
  Plus,
  Minus,
  Check,
  Zap,
  Timer,
  ShieldAlert,
  Trophy,
  ToggleLeft,
  ToggleRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useGame } from "@/lib/game-context"
import type { GameMode, Player, AIDifficulty } from "@/lib/game-store"
import { PLAYER_COLORS, DEFAULT_OPTIONS } from "@/lib/game-store"
import { CategoryManager } from "@/components/category-manager"

interface GameSetupProps {
  onBack: () => void
  onStart: () => void
}

const modes: { id: GameMode; label: string; desc: string; icon: typeof Bot; gradient: string }[] = [
  {
    id: "solo",
    label: "Solo vs IA",
    desc: "Affrontez un adversaire intelligent",
    icon: Bot,
    gradient: "linear-gradient(135deg, hsl(220, 72%, 52%), hsl(250, 60%, 55%))",
  },
  {
    id: "local",
    label: "Multijoueur local",
    desc: "Jouez a tour de role sur le meme appareil",
    icon: Users,
    gradient: "linear-gradient(135deg, hsl(158, 55%, 42%), hsl(180, 50%, 40%))",
  },
]

const difficulties: { id: AIDifficulty; label: string; desc: string; color: string }[] = [
  { id: "facile", label: "Facile", desc: "L'IA fait souvent des erreurs", color: "hsl(158, 55%, 42%)" },
  { id: "moyen", label: "Moyen", desc: "L'IA joue correctement", color: "hsl(45, 92%, 52%)" },
  { id: "difficile", label: "Difficile", desc: "L'IA trouve presque tout", color: "hsl(0, 80%, 58%)" },
]

const categoryHues: Record<string, number> = {
  animal: 25, fruit: 158, pays: 220, ville: 340, prenom: 270, metier: 45,
  couleur: 0, plante: 130, sport: 200, objet: 180, vetement: 310,
  nourriture: 35, marque: 260, celebrite: 50, instrument: 280,
}

export function GameSetup({ onBack, onStart }: GameSetupProps) {
  const {
    gameState,
    setMode,
    setPlayers,
    setCategories,
    setOptions,
    setTimer,
    setAIDifficulty,
    allCategories,
    startGame,
  } = useGame()

  const [step, setStep] = useState(0)
  const [selectedMode, setSelectedMode] = useState<GameMode>(gameState.mode)
  const [playerCount, setPlayerCount] = useState(2)
  const [playerNames, setPlayerNames] = useState<string[]>(["Joueur 1", "Joueur 2", "Joueur 3", "Joueur 4"])
  const [selectedCatIds, setSelectedCatIds] = useState<string[]>(
    gameState.categories.map((c) => c.id)
  )
  const [timer, setTimerLocal] = useState(gameState.options.timerSeconds)
  const [difficulty, setDifficulty] = useState<AIDifficulty>(gameState.options.aiDifficulty)
  const [maxRounds, setMaxRoundsLocal] = useState(gameState.options.maxRounds)
  const [bonusSpeed, setBonusSpeedLocal] = useState(gameState.options.bonusSpeed)
  const [contestationMode, setContestationModeLocal] = useState(gameState.options.contestationMode)

  const toggleCategory = (id: string) => {
    setSelectedCatIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  const handleStart = () => {
    setMode(selectedMode)
    setAIDifficulty(difficulty)
    setOptions({
      timerSeconds: timer,
      maxRounds,
      bonusSpeed,
      contestationMode,
      aiDifficulty: difficulty,
    })
    const selectedCats = allCategories.filter((c) => selectedCatIds.includes(c.id))
    setCategories(selectedCats)
    let players: Player[] = []
    if (selectedMode === "solo") {
      players = [
        { id: "p1", name: playerNames[0] || "Joueur 1", isAI: false, color: PLAYER_COLORS[0] },
        { id: "ai", name: "IA", isAI: true, color: PLAYER_COLORS[1] },
      ]
    } else {
      players = Array.from({ length: playerCount }, (_, i) => ({
        id: `p${i + 1}`,
        name: playerNames[i] || `Joueur ${i + 1}`,
        isAI: false,
        color: PLAYER_COLORS[i % PLAYER_COLORS.length],
      }))
    }
    setPlayers(players)
    startGame()
    onStart()
  }

  const totalSteps = 3
  const formatTimer = (s: number) => {
    const min = Math.floor(s / 60)
    const sec = s % 60
    return sec > 0 ? `${min}m${sec}s` : `${min}min`
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Button
            variant="ghost"
            onClick={step > 0 ? () => setStep(step - 1) : onBack}
            className="mb-6 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
        </motion.div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {["Mode", "Joueurs", "Options"].map((label, i) => (
              <span
                key={label}
                className={`text-xs font-sans font-medium transition-colors ${
                  i <= step ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))" }}
              animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 0: Mode */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2 text-foreground">
                Mode de jeu
              </h2>
              <p className="text-muted-foreground font-sans mb-6">
                Choisissez votre mode de jeu
              </p>

              <div className="flex flex-col gap-4">
                {modes.map((mode) => {
                  const Icon = mode.icon
                  const isSelected = selectedMode === mode.id
                  return (
                    <motion.div
                      key={mode.id}
                      whileHover={{ scale: 1.01, y: -2 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <Card
                        className={`cursor-pointer transition-all duration-300 rounded-2xl border-2 ${
                          isSelected
                            ? "border-primary shadow-lg"
                            : "border-border bg-card hover:border-primary/30 card-glow"
                        }`}
                        style={isSelected ? { boxShadow: "0 4px 20px hsl(25, 95%, 53%, 0.2)" } : {}}
                        onClick={() => setSelectedMode(mode.id)}
                      >
                        <CardContent className="flex items-center gap-4 p-6">
                          <div
                            className="w-14 h-14 rounded-2xl flex items-center justify-center text-primary-foreground flex-shrink-0 transition-all duration-300"
                            style={{
                              background: isSelected ? mode.gradient : "hsl(var(--muted))",
                              color: isSelected ? "white" : "hsl(var(--muted-foreground))",
                            }}
                          >
                            <Icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-display font-bold text-card-foreground text-lg">
                              {mode.label}
                            </h3>
                            <p className="text-sm text-muted-foreground font-sans">
                              {mode.desc}
                            </p>
                          </div>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                              style={{ background: mode.gradient }}
                            >
                              <Check className="h-4 w-4 text-primary-foreground" />
                            </motion.div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    size="lg"
                    className="rounded-2xl btn-gradient-primary px-8 font-display shine"
                    onClick={() => setStep(1)}
                  >
                    Suivant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Step 1: Players */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2 text-foreground">
                Joueurs
              </h2>
              <p className="text-muted-foreground font-sans mb-6">
                {selectedMode === "solo"
                  ? "Configurez votre partie solo"
                  : "Ajoutez les joueurs"}
              </p>

              {selectedMode === "solo" ? (
                <div className="flex flex-col gap-6">
                  <Card className="rounded-2xl border-border bg-card card-glow">
                    <CardContent className="p-6">
                      <Label className="text-foreground font-sans font-medium mb-3 block">Votre nom</Label>
                      <div className="relative input-glow rounded-xl overflow-hidden border border-border">
                        <div
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                          style={{ backgroundColor: PLAYER_COLORS[0] }}
                        />
                        <Input
                          value={playerNames[0]}
                          onChange={(e) => {
                            const names = [...playerNames]
                            names[0] = e.target.value
                            setPlayerNames(names)
                          }}
                          className="rounded-xl bg-transparent text-card-foreground border-0 pl-8 focus-visible:ring-0"
                          placeholder="Entrez votre nom"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <div>
                    <Label className="text-foreground font-sans font-medium mb-3 block flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" />
                      {"Difficulte de l'IA"}
                    </Label>
                    <div className="flex flex-col gap-3">
                      {difficulties.map((d) => (
                        <motion.div
                          key={d.id}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          <Card
                            className={`cursor-pointer transition-all duration-300 rounded-xl border-2 ${
                              difficulty === d.id
                                ? "border-primary bg-primary/5"
                                : "border-border bg-card hover:border-primary/30"
                            }`}
                            style={difficulty === d.id ? { boxShadow: `0 2px 12px ${d.color}30` } : {}}
                            onClick={() => setDifficulty(d.id)}
                          >
                            <CardContent className="flex items-center gap-4 p-4">
                              <div
                                className="w-3 h-3 rounded-full flex-shrink-0 transition-all"
                                style={{
                                  backgroundColor: difficulty === d.id ? d.color : "hsl(var(--muted-foreground))",
                                  boxShadow: difficulty === d.id ? `0 0 8px ${d.color}60` : "none",
                                }}
                              />
                              <div className="flex-1">
                                <p className="font-display font-bold text-card-foreground text-sm">{d.label}</p>
                                <p className="text-xs text-muted-foreground font-sans">{d.desc}</p>
                              </div>
                              {difficulty === d.id && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                >
                                  <Check className="h-4 w-4 text-primary" />
                                </motion.div>
                              )}
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <Card className="rounded-2xl border-border bg-card card-glow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <Label className="text-foreground font-sans font-medium">Nombre de joueurs</Label>
                        <div className="flex items-center gap-3">
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button
                              variant="outline"
                              size="icon"
                              className="rounded-full bg-card text-card-foreground border-border h-9 w-9"
                              onClick={() => setPlayerCount(Math.max(2, playerCount - 1))}
                              disabled={playerCount <= 2}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                          </motion.div>
                          <motion.span
                            key={playerCount}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-2xl font-display font-bold w-8 text-center text-foreground"
                          >
                            {playerCount}
                          </motion.span>
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button
                              variant="outline"
                              size="icon"
                              className="rounded-full bg-card text-card-foreground border-border h-9 w-9"
                              onClick={() => setPlayerCount(Math.min(4, playerCount + 1))}
                              disabled={playerCount >= 4}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {Array.from({ length: playerCount }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <div className="relative input-glow rounded-xl overflow-hidden border border-border">
                        <div
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                          style={{ backgroundColor: PLAYER_COLORS[i % PLAYER_COLORS.length] }}
                        />
                        <Input
                          value={playerNames[i]}
                          onChange={(e) => {
                            const names = [...playerNames]
                            names[i] = e.target.value
                            setPlayerNames(names)
                          }}
                          className="rounded-xl bg-card text-card-foreground border-0 pl-8 focus-visible:ring-0"
                          placeholder={`Joueur ${i + 1}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="mt-8 flex justify-end">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    size="lg"
                    className="rounded-2xl btn-gradient-primary px-8 font-display shine"
                    onClick={() => setStep(2)}
                  >
                    Suivant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Categories & Timer */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2 text-foreground">
                {"Categories & Chrono"}
              </h2>
              <p className="text-muted-foreground font-sans mb-6">
                {"Personnalisez les regles de la partie"}
              </p>

              {/* Categories via CategoryManager */}
              <div className="mb-6">
                <Label className="text-foreground font-sans font-medium mb-3 block">
                  Catégories ({selectedCatIds.length} sélectionnées)
                </Label>
                <CategoryManager
                  onBack={() => {}}
                  selectedCatIds={selectedCatIds}
                  onToggleCategory={toggleCategory}
                  onSelectSet={(ids) => setSelectedCatIds(ids)}
                />
              </div>

              {/* Timer */}
              <Card className="rounded-2xl border-border bg-card card-glow mb-4">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: "linear-gradient(135deg, hsl(220, 72%, 52%), hsl(250, 60%, 55%))" }}
                    >
                      <Timer className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-card-foreground">Chronomètre</p>
                      <p className="text-xs text-muted-foreground font-sans">Temps par manche</p>
                    </div>
                    <div className="ml-auto">
                      <motion.span
                        key={timer}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-2xl font-display font-bold text-primary"
                      >
                        {formatTimer(timer)}
                      </motion.span>
                    </div>
                  </div>
                  <Slider
                    value={[timer]}
                    onValueChange={([v]) => setTimerLocal(v)}
                    min={30}
                    max={300}
                    step={15}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground font-sans mt-2">
                    <span>30s</span>
                    <span>2m30</span>
                    <span>5min</span>
                  </div>
                </CardContent>
              </Card>

              {/* Nombre de manches */}
              <Card className="rounded-2xl border-border bg-card card-glow mb-4">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, hsl(45, 92%, 52%), hsl(25, 95%, 53%))" }}
                      >
                        <Trophy className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-card-foreground">Nombre de manches</p>
                        <p className="text-xs text-muted-foreground font-sans">De 1 à 10 manches</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          variant="outline"
                          size="icon"
                          className="rounded-full bg-card text-card-foreground border-border h-9 w-9"
                          onClick={() => setMaxRoundsLocal((p) => Math.max(1, p - 1))}
                          disabled={maxRounds <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      </motion.div>
                      <motion.span
                        key={maxRounds}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-2xl font-display font-bold w-8 text-center text-foreground"
                      >
                        {maxRounds}
                      </motion.span>
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          variant="outline"
                          size="icon"
                          className="rounded-full bg-card text-card-foreground border-border h-9 w-9"
                          onClick={() => setMaxRoundsLocal((p) => Math.min(10, p + 1))}
                          disabled={maxRounds >= 10}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Options avancées */}
              <div className="flex flex-col gap-3 mb-6">
                {/* Bonus vitesse */}
                <Card className="rounded-2xl border-border bg-card card-glow">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center"
                          style={{ background: "linear-gradient(135deg, hsl(45, 92%, 52%), hsl(25, 95%, 53%))" }}
                        >
                          <Zap className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="font-display font-bold text-card-foreground text-sm">Bonus vitesse</p>
                          <p className="text-xs text-muted-foreground font-sans">+2 pts pour le premier à répondre</p>
                        </div>
                      </div>
                      <motion.button
                        onClick={() => setBonusSpeedLocal((p) => !p)}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Activer/désactiver le bonus vitesse"
                        aria-checked={bonusSpeed}
                        role="switch"
                      >
                        {bonusSpeed
                          ? <ToggleRight className="h-7 w-7 text-primary" />
                          : <ToggleLeft className="h-7 w-7 text-muted-foreground" />
                        }
                      </motion.button>
                    </div>
                  </CardContent>
                </Card>

                {/* Mode contestation */}
                {selectedMode === "local" && (
                  <Card className="rounded-2xl border-border bg-card card-glow">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{ background: "linear-gradient(135deg, hsl(0, 80%, 58%), hsl(25, 90%, 53%))" }}
                          >
                            <ShieldAlert className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="font-display font-bold text-card-foreground text-sm">Contestations</p>
                            <p className="text-xs text-muted-foreground font-sans">Vote pour invalider une réponse</p>
                          </div>
                        </div>
                        <motion.button
                          onClick={() => setContestationModeLocal((p) => !p)}
                          whileTap={{ scale: 0.9 }}
                          aria-label="Activer/désactiver les contestations"
                          aria-checked={contestationMode}
                          role="switch"
                        >
                          {contestationMode
                            ? <ToggleRight className="h-7 w-7 text-primary" />
                            : <ToggleLeft className="h-7 w-7 text-muted-foreground" />
                          }
                        </motion.button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              <div className="mt-8 flex justify-end">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    size="lg"
                    className="rounded-2xl btn-gradient-primary px-10 font-display shine"
                    onClick={handleStart}
                    disabled={selectedCatIds.length < 3}
                  >
                    {"C'est parti !"}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
