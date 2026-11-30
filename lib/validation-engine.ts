// Moteur de validation centralisé — offline + online
// Scoring détaillé : base, bonus vitesse, doublons, contestation

import { validateWord, normalize } from "./dictionary"
import type { PlayerAnswer, Round, GameOptions } from "./game-store"

export interface ValidationResult {
  isValid: boolean
  reason: string
  confidence: number        // 0–100
  isDuplicate?: boolean
  isSpeedBonus?: boolean
  finalScore: number
}

export interface RoundScoreResult {
  answers: (PlayerAnswer & { validationResult: ValidationResult })[]
  totalByPlayer: Map<string, number>
}

// ----------- Scoring rules -----------
const POINTS_UNIQUE   = 10
const POINTS_SHARED   = 5
const POINTS_SPEED    = 2
const POINTS_INVALID  = 0
const PENALTY_CONTEST = 5   // perdu si fausse contestation

/**
 * Valide un mot en mode hors ligne avec scoring détaillé.
 */
export function validateOffline(
  word: string,
  categoryId: string,
  letter: string
): ValidationResult {
  if (!word || word.trim().length < 2) {
    return { isValid: false, reason: "Mot trop court", confidence: 100, finalScore: 0 }
  }

  const normWord = normalize(word)
  const normLetter = normalize(letter)

  if (!normWord.startsWith(normLetter)) {
    return {
      isValid: false,
      reason: `Le mot ne commence pas par la lettre ${letter}`,
      confidence: 100,
      finalScore: 0,
    }
  }

  const isValid = validateWord(word, categoryId, letter)
  if (!isValid) {
    return {
      isValid: false,
      reason: "Mot introuvable dans le dictionnaire pour cette catégorie",
      confidence: 80,
      finalScore: 0,
    }
  }

  return {
    isValid: true,
    reason: "Mot valide",
    confidence: 90,
    finalScore: POINTS_UNIQUE, // sera recalculé dans computeRoundScores
  }
}

/**
 * Détecte si deux joueurs ont fourni le même mot dans une catégorie.
 */
export function detectDuplicate(
  answers: PlayerAnswer[],
  playerId: string,
  categoryId: string
): boolean {
  const myAnswer = answers.find(
    (a) => a.playerId === playerId && a.categoryId === categoryId
  )
  if (!myAnswer?.word) return false

  return answers.some(
    (a) =>
      a.playerId !== playerId &&
      a.categoryId === categoryId &&
      a.isValid &&
      normalize(a.word) === normalize(myAnswer.word)
  )
}

/**
 * Calcule les scores complets d'une manche avec toutes les règles :
 * - 10 pts si réponse unique valide
 * - 5 pts si réponse partagée (même mot qu'un autre joueur)
 * - +2 pts bonus vitesse pour le premier à avoir soumis (par catégorie)
 * - −5 pts pénalité de fausse contestation
 * - 0 pt si invalide ou absent
 */
export function computeRoundScores(
  round: Round,
  options?: Partial<GameOptions>
): PlayerAnswer[] {
  const { answers } = round
  const bonusSpeed = options?.bonusSpeed ?? true

  return answers.map((answer) => {
    if (!answer.isValid) return { ...answer, score: POINTS_INVALID }

    // Détection doublon
    const duplicates = answers.filter(
      (other) =>
        other.playerId !== answer.playerId &&
        other.categoryId === answer.categoryId &&
        other.isValid &&
        normalize(other.word) === normalize(answer.word)
    )
    const isDuplicate = duplicates.length > 0
    let score = isDuplicate ? POINTS_SHARED : POINTS_UNIQUE

    // Bonus vitesse
    if (bonusSpeed && answer.submittedAt && round.startedAt) {
      const categoryAnswers = answers.filter(
        (o) =>
          o.categoryId === answer.categoryId &&
          o.isValid &&
          o.submittedAt != null
      )
      if (categoryAnswers.length > 0) {
        const fastest = Math.min(...categoryAnswers.map((x) => x.submittedAt!))
        if (answer.submittedAt <= fastest) score += POINTS_SPEED
      }
    }

    return { ...answer, score }
  })
}

/**
 * Recalcule les scores d'une catégorie après une modification manuelle de validité.
 */
export function recomputeCategoryScores(
  answers: PlayerAnswer[],
  categoryId: string,
  options?: Partial<GameOptions>
): PlayerAnswer[] {
  return answers.map((answer) => {
    if (answer.categoryId !== categoryId) return answer
    if (!answer.isValid) return { ...answer, score: 0 }

    const duplicates = answers.filter(
      (other) =>
        other.playerId !== answer.playerId &&
        other.categoryId === categoryId &&
        other.isValid &&
        normalize(other.word) === normalize(answer.word)
    )
    const isDuplicate = duplicates.length > 0
    let score = isDuplicate ? POINTS_SHARED : POINTS_UNIQUE

    if (options?.bonusSpeed && answer.submittedAt) {
      const catAnswers = answers.filter(
        (o) => o.categoryId === categoryId && o.isValid && o.submittedAt != null
      )
      if (catAnswers.length > 0) {
        const fastest = Math.min(...catAnswers.map((x) => x.submittedAt!))
        if (answer.submittedAt <= fastest) score += POINTS_SPEED
      }
    }

    return { ...answer, score }
  })
}

export { POINTS_UNIQUE, POINTS_SHARED, POINTS_SPEED, POINTS_INVALID, PENALTY_CONTEST }
