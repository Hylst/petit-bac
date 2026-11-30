"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Trash2, Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useGame } from "@/lib/game-context"
import { CATEGORY_SETS, DEFAULT_CATEGORIES } from "@/lib/game-store"

const CATEGORY_EMOJIS = [
  "📚","🎭","🌈","🔬","💰","🎸","🏰","🛸","🍦","🌊","🦋","⚡","🎯","🧩","🎪",
  "🦊","🌸","🏆","💡","🎨","🗺️","🧠","💎","🎬","📷",
]

const categoryHues: Record<string, number> = {
  animal: 25, fruit: 158, pays: 220, ville: 340, prenom: 270, metier: 45,
  couleur: 0, plante: 130, sport: 200, objet: 180, vetement: 310,
  nourriture: 35, marque: 260, celebrite: 50, instrument: 280,
}

interface CategoryManagerProps {
  onBack: () => void
  selectedCatIds: string[]
  onToggleCategory: (id: string) => void
  onSelectSet: (catIds: string[]) => void
}

export function CategoryManager({
  onBack,
  selectedCatIds,
  onToggleCategory,
  onSelectSet,
}: CategoryManagerProps) {
  const { allCategories, customCategories, addCustomCategory, removeCustomCategory } = useGame()

  const [newCatName, setNewCatName] = useState("")
  const [newCatEmoji, setNewCatEmoji] = useState("📚")
  const [showAdd, setShowAdd] = useState(false)
  const [activeTab, setActiveTab] = useState<"standard" | "custom" | "sets">("standard")

  const handleAddCustom = () => {
    if (!newCatName.trim()) return
    const id = `custom_${Date.now()}`
    addCustomCategory({ id, name: newCatName.trim(), emoji: newCatEmoji })
    setNewCatName("")
    setNewCatEmoji("📚")
    setShowAdd(false)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Tabs */}
      <div className="flex gap-2 p-1 rounded-2xl bg-muted">
        {[
          { id: "standard" as const, label: "Standards" },
          { id: "custom" as const, label: "Personnalisées" },
          { id: "sets" as const, label: "Sets prédéfinis" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-3 py-2 rounded-xl text-sm font-sans font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ---- Standard categories ---- */}
        {activeTab === "standard" && (
          <motion.div
            key="standard"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-xs text-muted-foreground font-sans mb-3">
              {selectedCatIds.length} catégorie(s) sélectionnée(s) — minimum 3
            </p>
            <div className="flex flex-wrap gap-2.5">
              {DEFAULT_CATEGORIES.map((cat, i) => {
                const isSelected = selectedCatIds.includes(cat.id)
                const hue = categoryHues[cat.id] ?? (i * 25) % 360
                return (
                  <motion.button
                    key={cat.id}
                    className="px-4 py-2.5 rounded-2xl text-sm font-sans font-semibold transition-all duration-200"
                    style={
                      isSelected
                        ? {
                            background: `linear-gradient(135deg, hsl(${hue}, 65%, 50%), hsl(${hue + 25}, 55%, 45%))`,
                            color: "white",
                            boxShadow: `0 3px 12px hsl(${hue}, 60%, 50%, 0.35)`,
                          }
                        : {
                            background: "hsl(var(--muted))",
                            color: "hsl(var(--muted-foreground))",
                          }
                    }
                    onClick={() => onToggleCategory(cat.id)}
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    {cat.emoji} {cat.name}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* ---- Custom categories ---- */}
        {activeTab === "custom" && (
          <motion.div
            key="custom"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-3"
          >
            {customCategories.length === 0 ? (
              <p className="text-sm text-muted-foreground font-sans text-center py-6">
                Aucune catégorie personnalisée. Créez-en une !
              </p>
            ) : (
              <div className="flex flex-wrap gap-2.5 mb-2">
                {customCategories.map((cat) => {
                  const isSelected = selectedCatIds.includes(cat.id)
                  return (
                    <div key={cat.id} className="flex items-center gap-1">
                      <motion.button
                        className="px-4 py-2.5 rounded-2xl text-sm font-sans font-semibold transition-all"
                        style={
                          isSelected
                            ? {
                                background: "linear-gradient(135deg, hsl(270, 65%, 50%), hsl(295, 55%, 45%))",
                                color: "white",
                                boxShadow: "0 3px 12px hsl(270, 60%, 50%, 0.35)",
                              }
                            : {
                                background: "hsl(var(--muted))",
                                color: "hsl(var(--muted-foreground))",
                              }
                        }
                        onClick={() => onToggleCategory(cat.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        {cat.emoji} {cat.name}
                      </motion.button>
                      <motion.button
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        onClick={() => removeCustomCategory(cat.id)}
                        whileTap={{ scale: 0.9 }}
                        aria-label={`Supprimer ${cat.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Add custom */}
            {!showAdd ? (
              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  className="w-full rounded-2xl border-dashed border-2 border-border text-muted-foreground hover:border-primary hover:text-primary font-sans"
                  onClick={() => setShowAdd(true)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Nouvelle catégorie
                </Button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="rounded-2xl border-border bg-card">
                  <CardContent className="p-5 flex flex-col gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground font-sans uppercase tracking-wide mb-2 block">
                        Nom de la catégorie
                      </Label>
                      <Input
                        value={newCatName}
                        onChange={(e) => setNewCatName(e.target.value)}
                        placeholder="ex: Personnage de manga…"
                        className="rounded-xl border-border bg-transparent"
                        autoFocus
                        onKeyDown={(e) => e.key === "Enter" && handleAddCustom()}
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground font-sans uppercase tracking-wide mb-2 block">
                        Emoji
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORY_EMOJIS.map((emoji) => (
                          <button
                            key={emoji}
                            className={`w-9 h-9 rounded-xl text-lg transition-all ${
                              newCatEmoji === emoji
                                ? "bg-primary/20 ring-2 ring-primary scale-110"
                                : "bg-muted hover:bg-muted/70"
                            }`}
                            onClick={() => setNewCatEmoji(emoji)}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 rounded-xl btn-gradient-primary font-display"
                        onClick={handleAddCustom}
                        disabled={!newCatName.trim()}
                      >
                        <Check className="mr-2 h-4 w-4" />
                        Ajouter
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => setShowAdd(false)}
                      >
                        Annuler
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ---- Predefined sets ---- */}
        {activeTab === "sets" && (
          <motion.div
            key="sets"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-3"
          >
            <p className="text-xs text-muted-foreground font-sans mb-1">
              Choisissez un thème prédéfini pour démarrer rapidement
            </p>
            {CATEGORY_SETS.map((set) => (
              <motion.div
                key={set.id}
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
              >
                <Card
                  className="rounded-2xl border-border bg-card cursor-pointer hover:border-primary/30 card-glow transition-all"
                  onClick={() => onSelectSet(set.categories)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{set.emoji}</span>
                      <div>
                        <p className="font-display font-bold text-card-foreground">{set.name}</p>
                        <p className="text-xs text-muted-foreground font-sans">
                          {set.categories.length} catégories
                        </p>
                      </div>
                      <div className="ml-auto">
                        <Sparkles className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {set.categories.map((catId) => {
                        const cat = DEFAULT_CATEGORIES.find((c) => c.id === catId)
                        if (!cat) return null
                        const hue = categoryHues[catId] ?? 180
                        return (
                          <span
                            key={catId}
                            className="text-xs px-2.5 py-1 rounded-full font-sans font-medium"
                            style={{
                              background: `hsl(${hue}, 60%, 90%)`,
                              color: `hsl(${hue}, 60%, 35%)`,
                            }}
                          >
                            {cat.emoji} {cat.name}
                          </span>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
