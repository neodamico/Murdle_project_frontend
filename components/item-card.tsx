"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, MapPin, Sword, Eye, Palette, Hand, Ruler, Weight } from "lucide-react"

interface ItemResponse {
  id: number
  nome: string
  texto: string
  altura?: number
  lateralidade?: string
  cor_olhos?: string
  cor_cabelo?: string
  extra?: string
}

interface ItemCardProps {
  item: ItemResponse
  type: "suspeito" | "local" | "arma"
  selected?: boolean
  onSelect?: () => void
}

export function ItemCard({ item, type, selected, onSelect }: ItemCardProps) {
  const getIcon = () => {
    switch (type) {
      case "suspeito":
        return <User className="h-5 w-5" />
      case "local":
        return <MapPin className="h-5 w-5" />
      case "arma":
        return <Sword className="h-5 w-5" />
    }
  }

  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-lg hover:shadow-accent/10 ${
        selected
          ? "border-2 border-accent ring-2 ring-accent/20 shadow-lg shadow-accent/20"
          : "hover:border-accent/50 shadow-md shadow-black/20"
      }`}
      onClick={onSelect}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          {getIcon()}
          <span className="line-clamp-1">{item.nome}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{item.texto}</p>

        {type === "suspeito" && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
            {item.altura && (
              <Badge variant="secondary" className="gap-1">
                <Ruler className="h-3 w-3" />
                {item.altura}m
              </Badge>
            )}
            {item.lateralidade && (
              <Badge variant="secondary" className="gap-1">
                <Hand className="h-3 w-3" />
                {item.lateralidade}
              </Badge>
            )}
            {item.cor_olhos && (
              <Badge variant="secondary" className="gap-1">
                <Eye className="h-3 w-3" />
                {item.cor_olhos}
              </Badge>
            )}
            {item.cor_cabelo && (
              <Badge variant="secondary" className="gap-1">
                <Palette className="h-3 w-3" />
                {item.cor_cabelo}
              </Badge>
            )}
          </div>
        )}

        {type === "local" && item.extra && (
          <div className="pt-2 border-t border-border/50">
            <Badge variant="secondary">{item.extra}</Badge>
          </div>
        )}

        {type === "arma" && item.extra && (
          <div className="pt-2 border-t border-border/50">
            <Badge variant="secondary" className="gap-1">
              <Weight className="h-3 w-3" />
              {item.extra}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
