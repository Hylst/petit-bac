"use client"

import { motion } from "framer-motion"
import type { Player } from "@/lib/game-store"

interface PlayerScoreBarProps {
  players: Player[]
  scores: Map<string, number>
  currentPlayerId?: string
  roundNumber: number
  maxRounds?: number
}

export function PlayerScoreBar({
  players,
  scores,
  currentPlayerId,
  roundNumber,
  maxRounds,
}: PlayerScoreBarProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-sans text-muted-foreground uppercase tracking-wide font-medium">
          Manche {roundNumber}{maxRounds ? ` / ${maxRounds}` : ""}
        </span>
      </div>
      <div className="flex gap-3 flex-wrap">
        {players.map((player) => {
          const isCurrent = player.id === currentPlayerId
          return (
            <motion.div
              key={player.id}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl transition-all duration-300 ${
                isCurrent ? "glass-card" : "bg-muted"
              }`}
              style={
                isCurrent
                  ? {
                      boxShadow: `0 4px 16px ${player.color}25, 0 0 0 2px ${player.color}30`,
                    }
                  : {}
              }
              animate={isCurrent ? { scale: 1.05 } : { scale: 1 }}
            >
              <div
                className="w-3.5 h-3.5 rounded-full flex-shrink-0 transition-all duration-300"
                style={{
                  backgroundColor: player.color,
                  boxShadow: isCurrent ? `0 0 8px ${player.color}60` : "none",
                }}
              />
              <span className="text-sm font-sans font-medium text-foreground">
                {player.name}
              </span>
              <motion.span
                key={scores.get(player.id) || 0}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className="text-sm font-display font-bold"
                style={{ color: player.color }}
              >
                {scores.get(player.id) || 0}
              </motion.span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
