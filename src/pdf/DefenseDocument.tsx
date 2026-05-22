import React from "react"
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer"

Font.register({
  family: "Inter",
  fonts: [
    {
      src: "https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKDuKmMIavI1wQ3g.ttf",
      fontWeight: 400,
    },
    {
      src: "https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKDuKmMIavI1oQ3g.ttf",
      fontWeight: 600,
    },
    {
      src: "https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKDuKmMIavI1wQ3g.ttf",
      fontWeight: 700,
    },
  ],
})

const styles = StyleSheet.create({
  page: {
    padding: 48,
    fontFamily: "Inter",
    fontSize: 10,
    color: "#1a1a1a",
    backgroundColor: "#ffffff",
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: "#0B1220",
    paddingBottom: 16,
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#0B1220",
  },
  headerSubtitle: {
    fontSize: 8,
    color: "#6B7280",
    marginTop: 2,
  },
  headerBadge: {
    backgroundColor: "#0B1220",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  headerBadgeText: {
    color: "#ffffff",
    fontSize: 8,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 20,
    color: "#0B1220",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: "#0B1220",
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  paragraph: {
    fontSize: 10,
    lineHeight: 1.6,
    color: "#374151",
    marginBottom: 8,
    textAlign: "justify",
  },
  signature: {
    marginTop: 40,
    alignItems: "center",
  },
  signatureLine: {
    width: 200,
    borderTopWidth: 1,
    borderTopColor: "#374151",
    marginBottom: 8,
  },
  signatureText: {
    fontSize: 10,
    color: "#374151",
    textAlign: "center",
    lineHeight: 1.8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 8,
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 7,
    color: "#9CA3AF",
  },
  footerBadge: {
    fontSize: 7,
    color: "#9CA3AF",
    fontStyle: "italic",
  },
})

function formatText(text: string): string[] {
  return text.split("\n").filter((line) => line.trim())
}

export default function DefenseDocument({
  title,
  content,
  posto,
  nome,
  funcao,
  om,
  cidade,
  data,
}: {
  title: string
  content: string
  posto: string
  nome: string
  funcao: string
  om: string
  cidade: string
  data: string
}) {
  const lines = formatText(content)

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Guardião Administrativo</Text>
            <Text style={styles.headerSubtitle}>
              Sistema de Defesas Administrativas Militares
            </Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>Documento Oficial</Text>
          </View>
        </View>

        <View style={styles.body}>
          {lines.map((line, index) => {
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
                <Text key={index} style={styles.title}>
                  {line}
                </Text>
              )
            }

            if (isSectionTitle) {
              return (
                <View key={index} style={styles.section}>
                  <Text style={styles.sectionTitle}>{line}</Text>
                </View>
              )
            }

            if (isEmpty) {
              return <View key={index} style={{ height: 8 }} />
            }

            return (
              <Text key={index} style={styles.paragraph}>
                {line}
              </Text>
            )
          })}

          <View style={styles.signature}>
            <View style={styles.signatureLine} />
            <Text style={styles.signatureText}>
              {posto} {nome}
            </Text>
            <Text style={styles.signatureText}>{funcao}</Text>
            <Text style={styles.signatureText}>{om}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {cidade}, {data}
          </Text>
          <Text style={styles.footerBadge}>
            Documento gerado automaticamente
          </Text>
        </View>
      </Page>
    </Document>
  )
}
