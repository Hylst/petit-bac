# Changelog - Le Petit Bac

Tous les changements notables de ce projet sont documentés dans ce fichier.

## [2.0.0] - 2026-02-15

### Major Updates: Visual Polish & Improved Validation

#### Ajoutés
- **Système de gradients animés**: Boutons avec dégradés (orange→corail, bleu→turquoise) et effets de survol
- **Animations enrichies**: 
  - Landing page: lettres flottantes avec parallaxe
  - Transitions page: slide, fade, scale avec durations dynamiques
  - Hover effects: glow, brightness, scale sur tous les éléments interactifs
- **Validation IA avancée**:
  - Fonction `validateRoundWithAI()` pour revalider une manche complète
  - Fonction `overrideAnswerValidity()` pour correction manuelle des points
  - Support Gemini et DeepSeek avec fallback offline
- **Amélioration dictionnaire**:
  - Extension à 700+ mots français
  - Normalisation accents et accents diacritiques
  - Support pluriels et formes conjuguées basiques
- **Système de scoring amélioré**:
  - Réponses uniques: 10 pts
  - Réponses communes: 5 pts
  - Réponses invalides: 0 pts
  - Validation contextuelle par catégorie
- **Indicateurs visuels**:
  - Checkmarks verts pour réponses valides
  - Croix rouges pour réponses invalides
  - Animations de feedback lors de la validation
- **Crédit créateur**: Ajout footer avec créateur Geoffroy Streit

#### Amélioré
- **Game Board**:
  - Meilleure gestion du timer avec closures ref-based
  - Validation progressive en temps réel
  - Indicateurs d'état des réponses
  - Support modes hors ligne et en ligne
- **Game Setup**:
  - Interface plus intuitive pour sélection mode/joueurs/catégories
  - Prévisualisation des catégories avec emojis
  - Confirmation visuelle des sélections
- **Results Page**:
  - Animations de confettis pour le gagnant
  - Breakdown détaillé des points par manche
  - Badges pour classement (1er, 2e, 3e)
- **Settings Page**:
  - Meilleure organisation des paramètres
  - Toggle clair mode sombre/clair
  - Gestion clés API avec validation

#### Changé
- **Palette de couleurs**:
  - Primary: Orange vibrant (#FF6B35) et Corail (#FF8A65)
  - Accent: Bleu ciel (#00BCD4) et Vert menthe (#4CAF50)
  - Neutrals: Gris clair et texte sombre
- **Typo**: Fredoka pour headings, Nunito pour body
- **CSS**: Utilitaires gradients, shadows, et animations globales

#### Correctif
- Fermeture correcte des timers dans game-board
- Normalisation des mots avec accents
- Gestion des cas limites en validation
- Animations fluides sans saccades

#### Documentation
- Ajout `about.md` avec infos créateur
- Ajout `structure.md` avec architecture détaillée
- Ajout `changelog.md` (ce fichier)
- Mise à jour `README.md` avec guide complet

---

## [1.0.0] - 2026-02-14

### Version Initiale Stable

#### Ajoutés
- **Core Game Logic**:
  - Système complet de jeu avec support 3 modes: Solo vs IA, Multijoueur local, Tutorial
  - Gestion état game via React Context
  - Validation réponses par dictionnaire local
  - Système de scoring automatique
  - Gestion multiples manches et joueurs
  
- **Pages & Composants**:
  - Landing Page: Menu principal avec boutons Jouer, Comment jouer, Paramètres
  - Rules Page: Tutoriel et explications des règles
  - Game Setup: Configuration nouvelle partie (mode, joueurs, catégories, temps)
  - Game Board: Plateau principal avec inputs par catégorie
  - Results Page: Écran de résultats finaux avec scores
  - Settings Page: Gestion préférences utilisateur
  
- **Features Avancées**:
  - 15 catégories disponibles avec emojis
  - Chrono configurable (30s à 5min)
  - Support IA avec 3 niveaux difficulté
  - Dictionnaire français intégré (~700 mots)
  - Dark mode / Light mode
  - Confettis sur victoire
  
- **Intégration IA**:
  - Support Gemini et DeepSeek
  - API route proxy pour sécurité clés API
  - Fallback mode offline si pas de clé API
  
- **Design**:
  - Design tokens avec Tailwind CSS
  - Palettes de couleurs cohérentes
  - Animations de base (reveal lettres, transitions pages)
  - Responsive design mobile-first
  - Support Dark/Light mode automatique

---

## [Roadmap Future]

### À Venir (V2.1+)

- [ ] Mode multijoueur en ligne via WebSockets
- [ ] Sauvegarde cloud des parties
- [ ] Statistiques joueur et historique
- [ ] Classement global et achievements
- [ ] Support langues supplémentaires (anglais, espagnol, etc.)
- [ ] Thèmes personnalisés et skins
- [ ] Mode temps réel avec chat
- [ ] Intégration badges et partage social
- [ ] Mode arcade avec challenges quotidiens
- [ ] Améliorations IA (plus rapide, plus précise)

---

## Format Changelog

Ce projet suit [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) 
et [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Les versions sont formatées comme: `[MAJOR.MINOR.PATCH]`
- **MAJOR**: Changements incompatibles
- **MINOR**: Nouvelles features compatible
- **PATCH**: Corrections bugs

Les changements sont catégorisés:
- **Ajoutés** (Added): Nouvelles features
- **Amélioré** (Improved): Améliorations features existantes
- **Changé** (Changed): Changements existantes features
- **Correctif** (Fixed): Corrections bugs
- **Supprimé** (Removed): Features supprimées
- **Documentation**: Changements documentation
