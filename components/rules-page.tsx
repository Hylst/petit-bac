"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Sparkles, Users, Clock, Trophy, Wifi, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface RulesPageProps {
  onBack: () => void
}

const rules = [
  {
    icon: Sparkles,
    title: "Le principe",
    description:
      "Une lettre est tiree au hasard. Vous devez trouver un mot commencant par cette lettre pour chaque categorie (Animal, Fruit, Pays, etc.).",
    gradient: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(340, 72%, 52%))",
  },
  {
    icon: Users,
    title: "Les modes de jeu",
    description:
      "Jouez seul contre l'IA ou en multijoueur local. Chaque mode offre une experience unique avec un systeme de points adapte.",
    gradient: "linear-gradient(135deg, hsl(158, 55%, 42%), hsl(180, 50%, 40%))",
  },
  {
    icon: Clock,
    title: "Le chrono",
    description:
      "Vous avez un temps limite (30s a 5min) pour remplir toutes les categories. Soyez rapide et precis !",
    gradient: "linear-gradient(135deg, hsl(220, 72%, 52%), hsl(250, 60%, 55%))",
  },
  {
    icon: Trophy,
    title: "Les points",
    description:
      "10 points pour un mot valide et unique. 5 points si un autre joueur a trouve le meme mot. 0 point pour un mot invalide ou manquant.",
    gradient: "linear-gradient(135deg, hsl(45, 92%, 52%), hsl(25, 95%, 53%))",
  },
]

const validationModes = [
  {
    icon: WifiOff,
    title: "Mode hors ligne",
    description:
      "Les reponses sont verifiees par un dictionnaire integre. En cas d'erreur, les joueurs peuvent corriger manuellement chaque reponse avec les boutons pouce.",
    gradient: "linear-gradient(135deg, hsl(220, 20%, 55%), hsl(220, 15%, 45%))",
  },
  {
    icon: Wifi,
    title: "Mode en ligne (IA)",
    description:
      "Ajoutez une cle API Gemini ou DeepSeek dans les parametres pour une validation par intelligence artificielle. L'IA valide aussi les noms propres et mots rares.",
    gradient: "linear-gradient(135deg, hsl(270, 60%, 55%), hsl(290, 50%, 50%))",
  },
]

export function RulesPage({ onBack }: RulesPageProps) {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
        </motion.div>

        <motion.h1
          className="text-4xl md:text-5xl font-display font-bold mb-8 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Comment jouer
        </motion.h1>

        {/* Main rules */}
        <div className="flex flex-col gap-5 mb-10">
          {rules.map((rule, i) => (
            <motion.div
              key={rule.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.12 }}
              whileHover={{ y: -2 }}
            >
              <Card className="border-border bg-card overflow-hidden rounded-2xl card-glow">
                <CardContent className="flex gap-4 p-6">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: rule.gradient }}
                  >
                    <rule.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-card-foreground mb-1">
                      {rule.title}
                    </h3>
                    <p className="text-muted-foreground font-sans leading-relaxed text-sm">
                      {rule.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Validation modes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-display font-bold mb-4 text-foreground">
            Modes de validation
          </h2>
          <div className="flex flex-col gap-4">
            {validationModes.map((mode, i) => (
              <motion.div
                key={mode.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.12 }}
                whileHover={{ y: -2 }}
              >
                <Card className="border-border bg-card overflow-hidden rounded-2xl card-glow">
                  <CardContent className="flex gap-4 p-6">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: mode.gradient }}
                    >
                      <mode.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-card-foreground mb-1">
                        {mode.title}
                      </h3>
                      <p className="text-muted-foreground font-sans leading-relaxed text-sm">
                        {mode.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tip */}
        <motion.div
          className="mt-8 p-6 rounded-2xl"
          style={{ background: "linear-gradient(135deg, hsl(25, 95%, 53%, 0.08), hsl(340, 72%, 52%, 0.04))" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <h3 className="font-display font-bold text-foreground mb-2">Astuce</h3>
          <p className="text-muted-foreground font-sans leading-relaxed text-sm">
            Utilisez la touche Tab ou Entree pour naviguer rapidement entre les categories
            pendant le jeu. Chaque seconde compte !
          </p>
        </motion.div>
      </div>
    </div>
  )
}
