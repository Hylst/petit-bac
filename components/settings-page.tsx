"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Download,
  Upload,
  Mail,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { useGame } from "@/lib/game-context"
import { loadMuted, setMuted } from "@/lib/sound"

interface SettingsPageProps {
  onBack: () => void
}

export function SettingsPage({ onBack }: SettingsPageProps) {
  const { theme, toggleTheme } = useGame()
  const [muted, setMutedState] = useState(false)

  useEffect(() => {
    setMutedState(loadMuted())
  }, [])

  const handleExport = () => {
    const data = {
      exportDate: new Date().toISOString(),
      version: "1.0",
      message: "Export Petit Bac",
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "petit-bac-export.json"
    a.click()
    URL.revokeObjectURL(url)
  }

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
          {"Parametres"}
        </motion.h1>

        <div className="flex flex-col gap-5">
          {/* Theme */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -2 }}
          >
            <Card className="rounded-2xl border-border bg-card card-glow">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: theme === "dark"
                        ? "linear-gradient(135deg, hsl(220, 72%, 52%), hsl(250, 60%, 55%))"
                        : "linear-gradient(135deg, hsl(45, 92%, 52%), hsl(25, 95%, 53%))",
                    }}
                  >
                    {theme === "light" ? (
                      <Sun className="h-5 w-5 text-primary-foreground" />
                    ) : (
                      <Moon className="h-5 w-5 text-primary-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="font-display font-bold text-card-foreground">
                      {"Theme sombre"}
                    </p>
                    <p className="text-sm text-muted-foreground font-sans">
                      {"Basculer entre le mode clair et sombre"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={theme === "dark"}
                  onCheckedChange={toggleTheme}
                />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -2 }}
          >
            <Card className="rounded-2xl border-border bg-card card-glow">
              <CardContent className="p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, hsl(200, 60%, 48%), hsl(220, 55%, 45%))" }}
                  >
                    {muted ? <VolumeX className="h-5 w-5 text-primary-foreground" /> : <Volume2 className="h-5 w-5 text-primary-foreground" />}
                  </div>
                  <div>
                    <p className="font-display font-bold text-card-foreground">Sons</p>
                    <p className="text-sm text-muted-foreground font-sans">
                      Revelation, tic-tac et validation
                    </p>
                  </div>
                </div>
                <Switch
                  checked={!muted}
                  onCheckedChange={(value) => { setMuted(!value); setMutedState(!value) }}
                />
              </CardContent>
            </Card>
          </motion.div>

{/* Export / Import */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -2 }}
          >
            <Card className="rounded-2xl border-border bg-card card-glow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, hsl(158, 55%, 42%), hsl(180, 50%, 40%))" }}
                  >
                    <Download className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-card-foreground">
                      {"Donnees"}
                    </p>
                    <p className="text-sm text-muted-foreground font-sans">
                      {"Exporter ou importer vos donnees de jeu"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      variant="outline"
                      className="rounded-xl glass-card card-glow text-foreground border-border w-full"
                      onClick={handleExport}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Exporter
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      variant="outline"
                      className="rounded-xl glass-card card-glow text-foreground border-border w-full"
                      onClick={() => {
                        const input = document.createElement("input")
                        input.type = "file"
                        input.accept = ".json"
                        input.click()
                      }}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Importer
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* About */}
          <motion.div
            className="p-6 rounded-2xl"
            style={{ background: "linear-gradient(135deg, hsl(25, 95%, 53%, 0.06), hsl(158, 55%, 42%, 0.04))" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="font-display font-bold text-foreground mb-2">
              {"A propos"}
            </h3>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-3">
              Le Petit Bac est un jeu de mots classique francais. Cette version
              enrichie propose des modes solo contre l{"'"}IA, multijoueur local, et une
              validation intelligente des reponses en mode hors ligne ou en ligne.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground/70 font-sans">
              <span>{"Cree par"}</span>
              <a
                href="mailto:geoffroy.streit@gmail.com"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors underline-offset-2 hover:underline"
              >
                <Mail className="h-3 w-3" />
                Geoffroy Streit
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
