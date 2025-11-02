"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { api, type CasoSimples } from "@/lib/api"

export function CaseList() {
  const [casos, setCasos] = useState<CasoSimples[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api
      .getCasos()
      .then((data) => {
        setCasos(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error("Erro ao carregar casos:", err)
        setError("Não foi possível carregar os casos. Verifique se o backend está rodando.")
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-6 bg-muted rounded" />
            </CardHeader>
            <CardContent>
              <div className="h-4 bg-muted rounded w-2/3" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-destructive">
        <CardContent className="pt-6">
          <p className="text-destructive text-center">{error}</p>
          <p className="text-sm text-muted-foreground text-center mt-2">
            Backend esperado em: http://localhost:8080/api
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {casos.map((caso) => (
        <Link key={caso.id} href={`/caso/${caso.id}`}>
          <Card className="hover:shadow-lg transition-all hover:border-accent cursor-pointer h-full shadow-md shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-accent drop-shadow-[0_0_6px_rgba(74,222,128,0.4)]" />
                <span className="line-clamp-2">{caso.titulo}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full justify-between group">
                Investigar Caso
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
