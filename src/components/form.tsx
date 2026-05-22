"use client"

import { useCallback, useEffect, useRef } from "react"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { cn } from "@/lib/utils"
import type { FormData } from "@/lib/generateDefense"
import FormActions from "./form-actions"

interface FormProps {
  data: FormData
  onChange: (data: FormData) => void
  onGenerate: () => void
  loading: boolean
}

const tipoDefesaOptions = [
  { value: "administrativa", label: "Administrativa" },
  { value: "tecnica", label: "Técnica Militar" },
  { value: "juridica", label: "Jurídica Avançada" },
] as const

function applyDateMask(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8)
  if (digits.length <= 4) return digits
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`
}

function applyPlateMask(value: string): string {
  const upper = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7)
  if (upper.length <= 3) return upper
  return `${upper.slice(0, 3)}-${upper.slice(3)}`
}

export default function Form({
  data,
  onChange,
  onGenerate,
  loading,
}: FormProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const autoResize = useCallback(() => {
    const ta = textareaRef.current
    if (ta) {
      ta.style.height = "auto"
      ta.style.height = `${ta.scrollHeight}px`
    }
  }, [])

  useEffect(() => {
    autoResize()
  }, [data.relato, autoResize])

  const updateField = useCallback(
    <K extends keyof FormData>(field: K, value: FormData[K]) => {
      onChange({ ...data, [field]: value })
    },
    [data, onChange]
  )

  const inputClass =
    "peer bg-transparent border border-white/10 rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-white/20 transition-all duration-200 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 hover:border-white/20 w-full"

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-6 overflow-y-auto px-1 py-6 scrollbar-thin">
        {/* Seção 1 — Dados Militares */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent/80">
              Dados Militares
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-accent/50 to-transparent" />
          </div>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="nome">Nome completo</Label>
              <Input
                id="nome"
                placeholder="Ex: João Silva Santos"
                value={data.nome}
                onChange={(e) => updateField("nome", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="posto">Posto/Graduação</Label>
                <Input
                  id="posto"
                  placeholder="Ex: 1º Tenente"
                  value={data.posto}
                  onChange={(e) => updateField("posto", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="om">Organização Militar</Label>
                <Input
                  id="om"
                  placeholder="Ex: 5º BPM"
                  value={data.om}
                  onChange={(e) => updateField("om", e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="funcao">Função</Label>
              <Input
                id="funcao"
                placeholder="Ex: Comandante de VTR"
                value={data.funcao}
                onChange={(e) => updateField("funcao", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prefixo">Prefixo da viatura</Label>
                <Input
                  id="prefixo"
                  placeholder="Ex: VTR-123"
                  value={data.prefixo}
                  onChange={(e) => updateField("prefixo", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="placa">Placa</Label>
                <Input
                  id="placa"
                  placeholder="Ex: ABC-1234"
                  value={data.placa}
                  onChange={(e) =>
                    updateField("placa", applyPlateMask(e.target.value))
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Seção 2 — Dados da Infração */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent/80">
              Dados da Infração
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-accent/50 to-transparent" />
          </div>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="numeroInfracao">Nº da infração</Label>
                <Input
                  id="numeroInfracao"
                  placeholder="Ex: 00123456"
                  value={data.numeroInfracao}
                  onChange={(e) =>
                    updateField("numeroInfracao", e.target.value)
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="artigoCTB">Artigo CTB</Label>
                <Input
                  id="artigoCTB"
                  placeholder="Ex: 218"
                  value={data.artigoCTB}
                  onChange={(e) => updateField("artigoCTB", e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="cidade">Cidade</Label>
                <Input
                  id="cidade"
                  placeholder="Ex: São Paulo"
                  value={data.cidade}
                  onChange={(e) => updateField("cidade", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="data">Data</Label>
                <Input
                  id="data"
                  type="date"
                  value={data.data}
                  onChange={(e) => updateField("data", e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tipoInfracao">Tipo de infração</Label>
              <Input
                id="tipoInfracao"
                placeholder="Ex: Excesso de velocidade"
                value={data.tipoInfracao}
                onChange={(e) => updateField("tipoInfracao", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Seção 3 — Relato */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent/80">
              Relato da Ocorrência
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-accent/50 to-transparent" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="relato">
              Descreva a ocorrência operacional...
            </Label>
            <textarea
              ref={textareaRef}
              id="relato"
              className={cn(inputClass, "min-h-[140px] resize-none")}
              placeholder="Descreva detalhadamente os fatos relacionados à ocorrência operacional que motivam a presente defesa..."
              value={data.relato}
              onChange={(e) => {
                updateField("relato", e.target.value)
                autoResize()
              }}
              onInput={autoResize}
            />
          </div>
        </div>

        {/* Seção 4 — Tipo de Defesa */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent/80">
              Tipo de Defesa
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-accent/50 to-transparent" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {tipoDefesaOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateField("tipoDefesa", opt.value)}
                className={cn(
                  "rounded-lg border px-3 py-2.5 text-xs font-medium transition-all duration-200",
                  data.tipoDefesa === opt.value
                    ? "border-accent/50 bg-accent/10 text-accent shadow-[0_0_15px_rgba(110,231,183,0.1)]"
                    : "border-white/10 bg-transparent text-white/50 hover:border-white/20 hover:text-white/70"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <FormActions loading={loading} onGenerate={onGenerate} />
    </div>
  )
}
