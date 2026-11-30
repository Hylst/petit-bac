// Game store — types, état initial, utilitaires
// Fondations : GameState enrichi, GamePhase, persistance localStorage

export type GameMode = "solo" | "local" | "online"
export type AIDifficulty = "facile" | "moyen" | "difficile"
export type GamePhase = "setup" | "countdown" | "playing" | "reviewing" | "results"

export interface Category {
  id: string
  name: string
  emoji: string
  custom?: boolean
}

export interface Player {
  id: string
  name: string
  isAI: boolean
  color: string
}

export interface PlayerAnswer {
  playerId: string
  categoryId: string
  word: string
  isValid: boolean | null
  score: number
  submittedAt?: number       // timestamp ms pour bonus de vitesse
  contested?: boolean        // réponse contestée par un adversaire
  contestedBy?: string[]     // ids joueurs ayant contesté
  contestResolved?: boolean
}

export interface Round {
  letter: string
  answers: PlayerAnswer[]
  completed: boolean
  bacCallerId?: string        // id du joueur ayant crié "Bac !"
  bacCalledAt?: number        // timestamp ms
  startedAt?: number          // timestamp ms de début de manche
}

export interface GameOptions {
  maxRounds: number           // nombre total de manches (1–10)
  bonusSpeed: boolean         // +2 pts pour le premier à soumettre
  contestationMode: boolean   // vote de contestation activé
  timerSeconds: number
  aiDifficulty: AIDifficulty
}

export interface HighScore {
  date: string
  winner: string
  score: number
  mode: GameMode
  rounds: number
}

export interface GameState {
  mode: GameMode
  phase: GamePhase
  players: Player[]
  categories: Category[]
  rounds: Round[]
  currentRoundIndex: number
  options: GameOptions
  isPlaying: boolean
  usedLetters: string[]
  customCategories: Category[]
}

// Catégories par défaut
export const DEFAULT_CATEGORIES: Category[] = [
  { id: "animal",      name: "Animal",      emoji: "🐾" },
  { id: "fruit",       name: "Fruit",       emoji: "🍎" },
  { id: "pays",        name: "Pays",        emoji: "🌍" },
  { id: "ville",       name: "Ville",       emoji: "🏙️" },
  { id: "prenom",      name: "Prénom",      emoji: "👤" },
  { id: "metier",      name: "Métier",      emoji: "👷" },
  { id: "couleur",     name: "Couleur",     emoji: "🎨" },
  { id: "plante",      name: "Plante",      emoji: "🌿" },
  { id: "sport",       name: "Sport",       emoji: "⚽" },
  { id: "objet",       name: "Objet",       emoji: "📦" },
  { id: "vetement",    name: "Vêtement",    emoji: "👗" },
  { id: "nourriture",  name: "Nourriture",  emoji: "🍕" },
  { id: "marque",      name: "Marque",      emoji: "🏷️" },
  { id: "celebrite",   name: "Célébrité",   emoji: "⭐" },
  { id: "instrument",  name: "Instrument",  emoji: "🎵" },
]

// Sets de catégories prédéfinis (Étape 6)
export const CATEGORY_SETS: { id: string; name: string; emoji: string; categories: string[] }[] = [
  {
    id: "classique",
    name: "Classique",
    emoji: "🎲",
    categories: ["animal", "fruit", "pays", "ville", "prenom", "metier", "couleur", "plante"],
  },
  {
    id: "geo",
    name: "Géographie",
    emoji: "🌍",
    categories: ["pays", "ville", "plante", "animal", "sport", "nourriture"],
  },
  {
    id: "culture",
    name: "Pop Culture",
    emoji: "🎬",
    categories: ["celebrite", "marque", "instrument", "sport", "prenom", "metier"],
  },
  {
    id: "sciences",
    name: "Sciences",
    emoji: "🔬",
    categories: ["animal", "plante", "instrument", "metier", "pays", "objet"],
  },
  {
    id: "enfants",
    name: "Enfants",
    emoji: "🧒",
    categories: ["animal", "fruit", "couleur", "prenom", "nourriture", "vetement"],
  },
]

export const PLAYER_COLORS = [
  "#E8652D",
  "#2E9E6E",
  "#3B7DD8",
  "#D94A7B",
  "#E5A525",
  "#7C3AED",
]

// Alphabet étendu — inclut toutes les lettres praticables en français
const ALPHABET = "ABCDEFGHIJLMNOPRSTV".split("")

export function getRandomLetter(usedLetters: string[]): string {
  const available = ALPHABET.filter((l) => !usedLetters.includes(l))
  if (available.length === 0) return ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  return available[Math.floor(Math.random() * available.length)]
}

// Options par défaut
export const DEFAULT_OPTIONS: GameOptions = {
  maxRounds: 5,
  bonusSpeed: true,
  contestationMode: false,
  timerSeconds: 120,
  aiDifficulty: "moyen",
}

export function createInitialGameState(): GameState {
  return {
    mode: "solo",
    phase: "setup",
    players: [],
    categories: DEFAULT_CATEGORIES.slice(0, 6),
    rounds: [],
    currentRoundIndex: 0,
    options: { ...DEFAULT_OPTIONS },
    isPlaying: false,
    usedLetters: [],
    customCategories: [],
  }
}

// ---------- LocalStorage ----------

const LS_THEME   = "petitbac_theme"
const LS_OPTIONS = "petitbac_options"
const LS_SCORES  = "petitbac_highscores"
const LS_CUSTOM_CATS = "petitbac_custom_categories"

export function persistTheme(theme: "light" | "dark") {
  try { localStorage.setItem(LS_THEME, theme) } catch {}
}

export function loadTheme(): "light" | "dark" {
  try {
    const v = localStorage.getItem(LS_THEME)
    if (v === "dark" || v === "light") return v
    // Respect prefers-color-scheme
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark"
  } catch {}
  return "light"
}

export function persistOptions(opts: GameOptions) {
  try { localStorage.setItem(LS_OPTIONS, JSON.stringify(opts)) } catch {}
}

export function loadOptions(): GameOptions {
  try {
    const raw = localStorage.getItem(LS_OPTIONS)
    if (raw) return { ...DEFAULT_OPTIONS, ...JSON.parse(raw) }
  } catch {}
  return { ...DEFAULT_OPTIONS }
}

export function loadHighScores(): HighScore[] {
  try {
    const raw = localStorage.getItem(LS_SCORES)
    if (raw) return JSON.parse(raw)
  } catch {}
  return []
}

export function saveHighScore(score: HighScore) {
  try {
    const scores = loadHighScores()
    scores.push(score)
    scores.sort((a, b) => b.score - a.score)
    localStorage.setItem(LS_SCORES, JSON.stringify(scores.slice(0, 10)))
  } catch {}
}

export function persistCustomCategories(cats: Category[]) {
  try { localStorage.setItem(LS_CUSTOM_CATS, JSON.stringify(cats)) } catch {}
}

export function loadCustomCategories(): Category[] {
  try {
    const raw = localStorage.getItem(LS_CUSTOM_CATS)
    if (raw) return JSON.parse(raw)
  } catch {}
  return []
}

// ---------- Score computation ----------

export function calculateScores(
  round: Round,
  _players: Player[],
  options?: Partial<GameOptions>
): Map<string, number> {
  const scores = new Map<string, number>()

  round.answers.forEach((a) => {
    if (!a.isValid) return
    const existing = scores.get(a.playerId) || 0

    const sameWords = round.answers.filter(
      (other) =>
        other.categoryId === a.categoryId &&
        other.playerId !== a.playerId &&
        other.word.trim().toLowerCase() === a.word.trim().toLowerCase() &&
        other.isValid
    )
    const base = sameWords.length > 0 ? 5 : 10

    // Bonus vitesse : premier à avoir soumis dans cette catégorie
    let bonus = 0
    if (options?.bonusSpeed && a.submittedAt && round.startedAt) {
      const categoryAnswers = round.answers.filter(
        (other) => other.categoryId === a.categoryId && other.isValid && other.submittedAt
      )
      if (categoryAnswers.length > 0) {
        const fastest = Math.min(...categoryAnswers.map((x) => x.submittedAt!))
        if (a.submittedAt === fastest) bonus = 2
      }
    }

    scores.set(a.playerId, existing + base + bonus)
  })

  return scores
}
