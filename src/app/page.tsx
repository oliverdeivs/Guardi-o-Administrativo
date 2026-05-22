"use client"

import { useState, useCallback } from "react"
import { pdf } from "@react-pdf/renderer"
import Header from "@/components/header"
import Form from "@/components/form"
import PdfPreview from "@/components/pdf-preview"
import DefenseDocument from "@/pdf/DefenseDocument"
import { generateDefense, type FormData } from "@/lib/generateDefense"

const defaultFormData: FormData = {
  nome: "",
  posto: "",
  om: "",
  funcao: "",
  prefixo: "",
  placa: "",
  numeroInfracao: "",
  artigoCTB: "",
  cidade: "",
  data: "",
  tipoInfracao: "",
  relato: "",
  tipoDefesa: "administrativa",
}

function formatDateBR(data: string): string {
  if (!data) return ""
  const [ano, mes, dia] = data.split("-")
  return `${dia}/${mes}/${ano}`
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>(defaultFormData)
  const [refreshKey, setRefreshKey] = useState(0)
  const [loading, setLoading] = useState(false)

  const handleGenerate = useCallback(async () => {
    setLoading(true)
    try {
      setRefreshKey((k) => k + 1)

      const content = generateDefense(formData)
      const blob = await pdf(
        <DefenseDocument
          title="Defesa Administrativa"
          content={content}
          posto={formData.posto}
          nome={formData.nome}
          funcao={formData.funcao}
          om={formData.om}
          cidade={formData.cidade}
          data={formatDateBR(formData.data)}
        />
      ).toBlob()

      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `defesa_administrativa_${formData.nome.replace(/\s+/g, "_")}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Erro ao gerar PDF:", error)
    } finally {
      setLoading(false)
    }
  }, [formData])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col lg:flex-row">
        {/* Coluna esquerda — Formulário */}
        <div className="w-full border-white/5 lg:w-[480px] lg:min-w-[480px] lg:border-r">
          <div className="mx-auto h-full max-w-lg px-4 sm:px-6">
            <Form
              data={formData}
              onChange={setFormData}
              onGenerate={handleGenerate}
              loading={loading}
            />
          </div>
        </div>

        {/* Coluna direita — Preview */}
        <div className="hidden flex-1 lg:block">
          <PdfPreview data={formData} refreshKey={refreshKey} />
        </div>
      </main>

      {/* Mobile: botão fixo de GERAR PDF */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/5 bg-background/95 p-4 backdrop-blur-xl lg:hidden">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-bold text-[#0B1220] shadow-lg shadow-accent/20 transition-all duration-200 hover:bg-accent/90 disabled:opacity-50"
        >
          {loading ? (
            <>
              <svg
                className="h-5 w-5 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Gerando PDF...
            </>
          ) : (
            <>
              <svg
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              GERAR PDF
            </>
          )}
        </button>
      </div>
    </div>
  )
}
