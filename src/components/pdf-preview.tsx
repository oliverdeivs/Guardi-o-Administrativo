"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FileText, AlertCircle } from "lucide-react"
import type { FormData } from "@/lib/generateDefense"
import { generateDefense } from "@/lib/generateDefense"
import { cn } from "@/lib/utils"

interface PdfPreviewProps {
  data: FormData
  refreshKey: number
}

function formatText(text: string) {
  return text.split("\n").map((line, i) => {
    const isTitle =
      line === line.toUpperCase() && line.length > 5 && !line.startsWith(" ")
    const isSectionTitle =
      line.startsWith("I -") ||
      line.startsWith("II -") ||
      line.startsWith("III -") ||
      line.startsWith("IV -") ||
      line.startsWith("V -")
    const isEmpty = line.trim() === ""

    if (isTitle) {
      return (
        <h2
          key={i}
          className="mb-4 text-center text-sm font-bold uppercase tracking-wider text-white"
        >
          {line}
        </h2>
      )
    }

    if (isSectionTitle) {
      return (
        <h3
          key={i}
          className="mb-3 mt-4 text-xs font-bold text-accent/90"
        >
          {line}
        </h3>
      )
    }

    if (isEmpty) {
      return <div key={i} className="h-2" />
    }

    return (
      <p key={i} className="mb-2 text-xs leading-relaxed text-white/70 text-justify">
        {line}
      </p>
    )
  })
}

export default function PdfPreview({ data, refreshKey }: PdfPreviewProps) {
  const [content, setContent] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (data.nome && data.posto && data.om) {
      setContent(generateDefense(data))
    } else {
      setContent("")
    }
  }, [data, refreshKey])

  if (!mounted) return null

  const hasData = data.nome || data.posto || data.om

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-white/5 px-6 py-4">
        <FileText className="h-4 w-4 text-accent" />
        <span className="text-sm font-medium text-foreground">Pré-visualização</span>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <AnimatePresence mode="wait">
          {hasData ? (
            <motion.div
              key={refreshKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "mx-auto max-w-[210mm] rounded-lg border border-white/10 bg-white p-8 shadow-2xl"
              )}
            >
              <div className="mb-6 border-b-2 border-gray-900 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-base font-bold text-gray-900">
                      Guardião Administrativo
                    </h1>
                    <p className="text-[9px] text-gray-500">
                      Sistema de Defesas Administrativas Militares
                    </p>
                  </div>
                  <div className="rounded bg-gray-900 px-3 py-1">
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-white">
                      Documento Oficial
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">{formatText(content)}</div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full items-center justify-center"
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
                  <AlertCircle className="h-6 w-6 text-white/20" />
                </div>
                <p className="text-sm text-white/30">
                  Preencha os dados do formulário
                  <br />
                  para visualizar a prévia do documento
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
