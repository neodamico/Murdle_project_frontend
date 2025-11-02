// DEPOIS (produção + local)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

export interface CasoSimples {
  id: number
  titulo: string
}

export interface ItemResponse {
  id: number
  nome: string
  texto: string
  altura?: number
  lateralidade?: string
  cor_olhos?: string
  cor_cabelo?: string
  extra?: string
}

export interface CasoCompleto {
  id: number
  titulo: string
  texto: string
  locais: ItemResponse[]
  armas: ItemResponse[]
  suspeitos: ItemResponse[]
  dicas: string[]
}

export interface ValidacaoRequest {
  casoId: number
  suspeitoId: number
  localId: number
  armaId: number
}

export interface ValidacaoResponse {
  acertou: boolean
  mensagem: string
}

export const api = {
  // GET /api/casos - Lista todos os casos
  async getCasos(): Promise<CasoSimples[]> {
    const response = await fetch(`${API_BASE_URL}/casos`)
    if (!response.ok) throw new Error("Erro ao buscar casos")
    return response.json()
  },

  // GET /api/casos/{id} - Busca caso completo por ID
  async getCasoById(id: number): Promise<CasoCompleto> {
    const response = await fetch(`${API_BASE_URL}/casos/${id}`)
    if (!response.ok) throw new Error(`Erro ao buscar caso: ${response.status} ${response.statusText}`)
    const data = await response.json()

    console.log("[v0] ===== RESPOSTA COMPLETA DO BACKEND =====")
    console.log("[v0] Caso ID:", id)
    console.log("[v0] Dados completos:", JSON.stringify(data, null, 2))
    console.log("[v0] Suspeitos recebidos:", data.suspeitos)
    console.log(
      "[v0] IDs dos suspeitos:",
      data.suspeitos?.map((s: any) => ({ nome: s.nome, id: s.id })),
    )
    console.log("[v0] Locais recebidos:", data.locais)
    console.log(
      "[v0] IDs dos locais:",
      data.locais?.map((l: any) => ({ nome: l.nome, id: l.id })),
    )
    console.log("[v0] Armas recebidas:", data.armas)
    console.log(
      "[v0] IDs das armas:",
      data.armas?.map((a: any) => ({ nome: a.nome, id: a.id })),
    )
    console.log("[v0] ==========================================")

    return data
  },

  // POST /api/validar - Valida a solução do jogador
  async validarSolucao(request: ValidacaoRequest): Promise<ValidacaoResponse> {
    console.log("[v0] ===== ENVIANDO VALIDAÇÃO =====")
    console.log("[v0] Request:", JSON.stringify(request, null, 2))
    console.log("[v0] ==================================")

    const response = await fetch(`${API_BASE_URL}/validar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    })

    const data = await response.json()

    console.log("[v0] ===== RESPOSTA DA VALIDAÇÃO =====")
    console.log("[v0] Response:", JSON.stringify(data, null, 2))
    console.log("[v0] =====================================")

    if (!response.ok) throw new Error("Erro ao validar solução")
    return data
  },

  // GET /api/suspeitos - Lista todos os suspeitos (opcional)
  async getSuspeitos(): Promise<ItemResponse[]> {
    const response = await fetch(`${API_BASE_URL}/suspeitos`)
    if (!response.ok) throw new Error("Erro ao buscar suspeitos")
    return response.json()
  },

  // GET /api/locais - Lista todos os locais (opcional)
  async getLocais(): Promise<ItemResponse[]> {
    const response = await fetch(`${API_BASE_URL}/locais`)
    if (!response.ok) throw new Error("Erro ao buscar locais")
    return response.json()
  },

  // GET /api/armas - Lista todas as armas (opcional)
  async getArmas(): Promise<ItemResponse[]> {
    const response = await fetch(`${API_BASE_URL}/armas`)
    if (!response.ok) throw new Error("Erro ao buscar armas")
    return response.json()
  },
}