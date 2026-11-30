# Structure du Projet Le Petit Bac

## Architecture Générale

```
le-petit-bac/
├── app/                           # Application Next.js (App Router)
│   ├── layout.tsx                 # Root layout avec fonts et thème
│   ├── page.tsx                   # Page principale avec gestion d'état
│   ├── globals.css                # Styles globaux et animations
│   └── api/
│       └── ai/
│           └── route.ts           # Endpoint pour validation IA
│
├── components/                    # Composants React
│   ├── landing-page.tsx           # Page d'accueil avec menu principal
│   ├── rules-page.tsx             # Écran "Comment jouer"
│   ├── game-setup.tsx             # Configuration de nouvelle partie
│   ├── game-board.tsx             # Plateau de jeu principal
│   ├── letter-reveal.tsx          # Animation de révélation de lettre
│   ├── player-score-bar.tsx       # Barre de score des joueurs
│   ├── results-page.tsx           # Écran de résultats finaux
│   ├── settings-page.tsx          # Paramètres utilisateur
│   └── ui/                        # Composants shadcn/ui réutilisables
│
├── lib/                           # Utilitaires et logique métier
│   ├── game-context.tsx           # Context API pour état du jeu
│   ├── game-store.ts              # Types et interfaces du jeu
│   ├── dictionary.ts              # Dictionnaire français et validation
│   ├── ai-helper.ts               # Helpers pour appels IA
│   └── utils.ts                   # Utilitaires Tailwind (cn function)
│
├── public/                        # Fichiers statiques
├── package.json                   # Dépendances et scripts
├── tailwind.config.ts             # Configuration Tailwind avec design tokens
├── tsconfig.json                  # Configuration TypeScript
├── next.config.mjs                # Configuration Next.js
├── README.md                      # Guide de démarrage
├── about.md                       # Informations sur le projet
├── structure.md                   # Ce fichier
└── changelog.md                   # Historique des versions
```

## Flux de Données

### État Global du Jeu (GameContext)

```
GameContext (lib/game-context.tsx)
├── currentPage: 'landing' | 'rules' | 'setup' | 'playing' | 'results' | 'settings'
├── gameState: {
│   ├── mode: 'solo' | 'multiplayer' | 'vs-ai'
│   ├── players: Player[]
│   ├── currentRound: number
│   ├── currentLetter: string
│   ├── categories: string[]
│   ├── timeLimit: number
│   ├── roundAnswers: Record<playerId, Record<categoryId, Answer>>
│   ├── scores: Record<playerId, number>
│   └── roundScores: RoundScore[]
├── settings: {
│   ├── darkMode: boolean
│   ├── aiProvider: 'gemini' | 'deepseek' | 'offline'
│   ├── aiApiKey: string
│   └── autoValidation: boolean
└── methods: {
    ├── startNewGame()
    ├── submitRoundAnswers()
    ├── validateRoundWithAI()
    ├── overrideAnswerValidity()
    ├── endGame()
    └── ...
}
```

### Cycle de Jeu

1. **Landing** → Affiche menu principal, crédits créateur
2. **Rules** → Affiche tutoriel et règles du jeu
3. **Setup** → Configuration (mode, joueurs, catégories, temps)
4. **Playing** → Plateau principal avec:
   - Révélation animée de la lettre
   - Inputs pour chaque catégorie
   - Chrono en temps réel
   - Validation progressive
5. **Results** → Affichage des scores et confettis
6. **Settings** → Gestion des préférences utilisateur

## Validation des Réponses

### Mode Hors Ligne
- Validation via dictionnaire local (700+ mots français)
- Normalisation: accents, pluriels, conjugaisons basiques
- Vérification de pertinence catégorie/lettre
- Attribution points: unique (10) ou commune (5)

### Mode En Ligne (IA)
- Requête API vers Gemini ou DeepSeek
- Analyse contextuelle et vérification orthographe
- Validation pertinence catégorie
- Support correction manuelle via `overrideAnswerValidity()`

## Système de Points

```typescript
interface Answer {
  categoryId: string
  word: string
  isValid: boolean          // Déterminé par dictionnaire ou IA
  pointsAwarded: number     // 0, 5, ou 10
  uniqueAmongPlayers: boolean
}

Points:
- Réponse invalide: 0 pts
- Réponse commune (aussi donnée par un autre): 5 pts
- Réponse unique (aucun autre joueur): 10 pts
```

## Composants Clés

### GameBoard (game-board.tsx)
- Gère le plateau principal de jeu
- Timer avec countdown et soumission automatique
- Inputs par catégorie avec validation en temps réel
- Navigation Tab/Enter entre inputs
- Support modes hors ligne et en ligne

### GameSetup (game-setup.tsx)
- Sélection mode de jeu (solo/multijoueur/vs-IA)
- Création/édition des joueurs
- Sélection des 6 catégories (15 disponibles)
- Réglage du chrono (30s à 5min)
- Difficulté IA (facile/normal/difficile)

### ResultsPage (results-page.tsx)
- Classement final avec badges (1er, 2e, 3e)
- Détail par manche avec breakdown des points
- Confettis animés pour le gagnant
- Boutons rejouer ou retourner accueil

### SettingsPage (settings-page.tsx)
- Toggle mode sombre/clair
- Configuration clé API (Gemini/DeepSeek)
- Import/export de données de jeu
- Réinitialisation des paramètres

## Dépendances Principales

```json
{
  "next": "16.x",
  "react": "19.x",
  "typescript": "5.x",
  "tailwindcss": "3.x",
  "framer-motion": "11.x",
  "canvas-confetti": "1.x",
  "lucide-react": "0.x"
}
```

## Variables d'Environnement

- `NEXT_PUBLIC_APP_NAME`: Nom de l'application (optionnel)
- `NEXT_PUBLIC_CREATOR`: Créateur (Geoffroy Streit, optionnel)

Stockées localement (localStorage):
- `petit-bac-settings`: Préférences utilisateur
- `petit-bac-game-state`: État de la partie en cours (optionnel)

## Points d'Extension

- **Nouveaux modes**: Ajouter propriétés dans `GameMode` enum
- **Nouvelles catégories**: Ajouter à tableau `CATEGORIES` dans game-store.ts
- **Nouveaux fournisseurs IA**: Implémenter interface dans ai-helper.ts et API route
- **Animations personnalisées**: Ajouter keyframes dans globals.css
- **Nouveaux systèmes de scoring**: Modifier logique dans validateRoundWithAI()
