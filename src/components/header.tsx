"use client"

import { Shield } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 ring-1 ring-accent/20">
            <Shield className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-foreground">
              Guardião Administrativo
            </h1>
            <p className="text-xs text-white/40">
              Sistema de Defesas Administrativas Militares
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden rounded-full bg-accent/5 px-3 py-1 text-xs text-accent ring-1 ring-accent/20 sm:inline-block">
            v1.0.0
          </span>
        </div>
      </div>
    </motion.header>
  )
}
