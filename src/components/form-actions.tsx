"use client"

import { FileText, Loader2 } from "lucide-react"
import { Button } from "./ui/button"

interface FormActionsProps {
  loading: boolean
  onGenerate: () => void
}

export default function FormActions({ loading, onGenerate }: FormActionsProps) {
  return (
    <div className="sticky bottom-0 z-10 mt-6 flex flex-col gap-3 rounded-xl border border-white/5 bg-card/95 p-4 backdrop-blur-xl">
      <Button
        size="lg"
        className="w-full gap-2 text-base font-semibold"
        onClick={onGenerate}
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Gerando...
          </>
        ) : (
          <>
            <FileText className="h-5 w-5" />
            GERAR PDF
          </>
        )}
      </Button>
    </div>
  )
}
