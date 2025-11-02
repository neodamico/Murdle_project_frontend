"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, User, MapPin, Sword, Lightbulb, CheckCircle2, XCircle, AlertTriangle } from "lucide-react"
import { ItemCard } from "@/components/item-card"
import { DeductionGrid } from "@/components/deduction-grid"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { api, type CasoCompleto, type ValidacaoResponse } from "@/lib/api"

export function CaseDetail({ caseId }: { caseId: string }) {
  const router = useRouter()
  const [caso, setCaso] = useState<CasoCompleto | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedSuspeito, setSelectedSuspeito] = useState<number | null>(null)
  const [selectedLocal, setSelectedLocal] = useState<number | null>(null)
  const [selectedArma, setSelectedArma] = useState<number | null>(null)
  const [validacao, setValidacao] = useState<ValidacaoResponse | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [suspeitosIdNull, setSuspeitosIdNull] = useState(false)

  useEffect(() => {
    api
      .getCasoById(Number.parseInt(caseId))
      .then((data) => {
        console.log("[v0] ===== RESPOSTA COMPLETA DO BACKEND =====")
        console.log("[v0] Caso completo:", JSON.stringify(data, null, 2))
        console.log("[v0] ==========================================")

        const suspeitosComIdNull = data.suspeitos.filter((s) => s.id === null || s.id === undefined)

        console.log("[v0] ===== ANÁLISE DE IDs DOS SUSPEITOS =====")
        console.log("[v0] Total de suspeitos:", data.suspeitos.length)
        console.log("[v0] Suspeitos com ID null:", suspeitosComIdNull.length)
        console.log(
          "[v0] IDs dos suspeitos:",
          data.suspeitos.map((s) => s.id),
        )
        console.log("[v0] ============================================")

        if (suspeitosComIdNull.length > 0) {
          setSuspeitosIdNull(true)
          console.error("[v0] ERRO CRÍTICO: Backend não está retornando os IDs dos suspeitos!")
        }

        setCaso(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error("[v0] Erro ao carregar caso:", err)
        setError("Não foi possível carregar o caso. Verifique se o backend está rodando.")
        setLoading(false)
      })
  }, [caseId])

  const handleSelectSuspeito = (id: number) => {
    setSelectedSuspeito((prev) => (prev === id ? null : id))
  }

  const handleSelectLocal = (id: number) => {
    setSelectedLocal((prev) => (prev === id ? null : id))
  }

  const handleSelectArma = (id: number) => {
    setSelectedArma((prev) => (prev === id ? null : id))
  }

  const handleSubmit = async () => {
    if (!selectedSuspeito || !selectedLocal || !selectedArma) {
      alert("Por favor, selecione um suspeito, um local e uma arma.")
      return
    }

    const payload = {
      casoId: Number.parseInt(caseId),
      suspeitoId: selectedSuspeito,
      localId: selectedLocal,
      armaId: selectedArma,
    }

    console.log("[v0] ===== ENVIANDO VALIDAÇÃO =====")
    console.log("[v0] Payload:", JSON.stringify(payload, null, 2))
    console.log("[v0] ==================================")

    setSubmitting(true)
    try {
      const data = await api.validarSolucao(payload)
      console.log("[v0] Resposta da validação:", data)
      setValidacao(data)
    } catch (err) {
      console.error("[v0] Erro ao validar:", err)
      alert("Erro ao validar solução. Verifique se o backend está rodando.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="container mx-auto max-w-7xl">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-32 bg-muted rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !caso) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <Card className="border-destructive">
          <CardContent className="pt-6 space-y-2">
            <p className="text-destructive">{error || "Caso não encontrado."}</p>
            <p className="text-sm text-muted-foreground">Backend esperado em: http://localhost:8080/api</p>
            <Button onClick={() => router.push("/")} variant="outline" className="w-full mt-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar aos Casos
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => router.push("/")} className="gap-2 hover:text-accent">
            <ArrowLeft className="h-4 w-4" />
            Voltar aos Casos
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl space-y-8">
        {suspeitosIdNull && (
          <Alert variant="destructive" className="border-red-500 bg-red-950/30">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="space-y-2">
              <p className="font-bold text-lg">⚠️ ERRO CRÍTICO NO BACKEND</p>
              <p>
                Os IDs dos suspeitos estão retornando como <code className="bg-black/30 px-1 rounded">NULL</code> do
                backend.
              </p>
              <p className="font-semibold">Verifique no seu backend Java:</p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>
                  A tabela <code className="bg-black/30 px-1 rounded">suspeitos</code> tem a coluna{" "}
                  <code className="bg-black/30 px-1 rounded">id_suspeito</code> preenchida?
                </li>
                <li>
                  O método <code className="bg-black/30 px-1 rounded">getId_suspeito()</code> existe na entidade
                  Suspeito?
                </li>
                <li>
                  O <code className="bg-black/30 px-1 rounded">CasosController</code> está mapeando corretamente:{" "}
                  <code className="bg-black/30 px-1 rounded">item.setId(s.getId_suspeito())</code>?
                </li>
              </ol>
              <p className="text-amber-400 font-semibold mt-2">
                ⚠️ O app não funcionará corretamente até que os IDs sejam corrigidos no backend!
              </p>
            </AlertDescription>
          </Alert>
        )}

        {/* Case Title and Description */}
        <Card className="border-2 border-accent/20 shadow-lg shadow-accent/10">
          <CardHeader>
            <CardTitle className="text-2xl text-balance">{caso.titulo}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{caso.texto}</p>
          </CardContent>
        </Card>

        {/* Suspects */}
        <section>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-accent drop-shadow-[0_0_6px_rgba(74,222,128,0.4)]" />
            Suspeitos
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {caso.suspeitos.map((suspeito, index) => (
              <ItemCard
                key={suspeito.id ?? `suspeito-${index}`}
                item={suspeito}
                type="suspeito"
                selected={selectedSuspeito === suspeito.id}
                onSelect={() => suspeito.id && handleSelectSuspeito(suspeito.id)}
              />
            ))}
          </div>
        </section>

        {/* Locations */}
        <section>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-accent drop-shadow-[0_0_6px_rgba(74,222,128,0.4)]" />
            Locais
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {caso.locais.map((local, index) => (
              <ItemCard
                key={local.id ?? `local-${index}`}
                item={local}
                type="local"
                selected={selectedLocal === local.id}
                onSelect={() => local.id && handleSelectLocal(local.id)}
              />
            ))}
          </div>
        </section>

        {/* Weapons */}
        <section>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Sword className="h-5 w-5 text-accent drop-shadow-[0_0_6px_rgba(74,222,128,0.4)]" />
            Armas
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {caso.armas.map((arma, index) => (
              <ItemCard
                key={arma.id ?? `arma-${index}`}
                item={arma}
                type="arma"
                selected={selectedArma === arma.id}
                onSelect={() => arma.id && handleSelectArma(arma.id)}
              />
            ))}
          </div>
        </section>

        {/* Clues */}
        <section>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-accent drop-shadow-[0_0_6px_rgba(74,222,128,0.4)]" />
            Pistas e Indícios
          </h2>
          <Card className="shadow-md shadow-black/20">
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {caso.dicas.map((dica, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="font-semibold text-accent min-w-[2rem]">{index + 1}.</span>
                    <span className="text-muted-foreground">{dica}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Deduction Grids */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Tabelas de Dedução</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <DeductionGrid title="Armas × Suspeitos" rows={caso.armas} cols={caso.suspeitos} />
            <DeductionGrid title="Armas × Locais" rows={caso.armas} cols={caso.locais} />
            <DeductionGrid title="Locais × Suspeitos" rows={caso.locais} cols={caso.suspeitos} />
          </div>
        </section>

        {/* Submit Solution */}
        <section>
          <Card className="border-2 border-accent/20 shadow-lg shadow-accent/10">
            <CardHeader>
              <CardTitle>Solução do Caso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-sm font-medium mb-2">Suspeito Selecionado:</p>
                  <p className="text-muted-foreground">
                    {selectedSuspeito
                      ? caso.suspeitos.find((s) => s.id === selectedSuspeito)?.nome || "Nenhum"
                      : "Nenhum"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Local Selecionado:</p>
                  <p className="text-muted-foreground">
                    {selectedLocal ? caso.locais.find((l) => l.id === selectedLocal)?.nome || "Nenhum" : "Nenhum"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Arma Selecionada:</p>
                  <p className="text-muted-foreground">
                    {selectedArma ? caso.armas.find((a) => a.id === selectedArma)?.nome || "Nenhuma" : "Nenhuma"}
                  </p>
                </div>
              </div>

              {validacao && (
                <Alert variant={validacao.acertou ? "default" : "destructive"} className="shadow-md">
                  {validacao.acertou ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <AlertDescription>{validacao.mensagem}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleSubmit}
                disabled={submitting || !selectedSuspeito || !selectedLocal || !selectedArma || suspeitosIdNull}
                className="w-full shadow-lg shadow-accent/20"
                size="lg"
              >
                {suspeitosIdNull ? "Corrija o Backend Primeiro" : submitting ? "Verificando..." : "Enviar Solução"}
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 py-6 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Feito por <span className="font-semibold text-accent">Nelson Damico Junior</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
