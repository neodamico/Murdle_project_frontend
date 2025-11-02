"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X, HelpCircle } from "lucide-react"

interface Item {
  id: number | null
  nome: string
}

interface DeductionGridProps {
  title: string
  rows: Item[]
  cols: Item[]
}

type CellState = "empty" | "check" | "x" | "question"

export function DeductionGrid({ title, rows, cols }: DeductionGridProps) {
  const [grid, setGrid] = useState<Record<string, CellState>>({})

  const getCellKey = (rowId: number | null, colId: number | null, rowIndex: number, colIndex: number) => {
    const safeRowId = rowId ?? `row-${rowIndex}`
    const safeColId = colId ?? `col-${colIndex}`
    return `${safeRowId}-${safeColId}`
  }

  const cycleCell = (rowId: number | null, colId: number | null, rowIndex: number, colIndex: number) => {
    const key = getCellKey(rowId, colId, rowIndex, colIndex)
    const current = grid[key] || "empty"
    const states: CellState[] = ["empty", "check", "x", "question"]
    const currentIndex = states.indexOf(current)
    const nextState = states[(currentIndex + 1) % states.length]
    setGrid({ ...grid, [key]: nextState })
  }

  const renderCell = (state: CellState) => {
    switch (state) {
      case "check":
        return <Check className="h-4 w-4 text-accent drop-shadow-[0_0_4px_rgba(74,222,128,0.6)]" />
      case "x":
        return <X className="h-4 w-4 text-destructive drop-shadow-[0_0_4px_rgba(239,68,68,0.6)]" />
      case "question":
        return <HelpCircle className="h-4 w-4 text-amber-500 drop-shadow-[0_0_4px_rgba(245,158,11,0.6)]" />
      default:
        return null
    }
  }

  return (
    <Card className="shadow-md shadow-black/20">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-border p-2 bg-muted/50 text-xs font-medium"></th>
                {cols.map((col, colIndex) => (
                  <th
                    key={col.id ?? `col-${colIndex}`}
                    className="border border-border p-2 bg-muted/50 text-xs font-medium min-w-[80px]"
                  >
                    <div className="line-clamp-2 text-center">{col.nome}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={row.id ?? `row-${rowIndex}`}>
                  <td className="border border-border p-2 bg-muted/50 text-xs font-medium min-w-[80px]">
                    <div className="line-clamp-2">{row.nome}</div>
                  </td>
                  {cols.map((col, colIndex) => {
                    const key = getCellKey(row.id, col.id, rowIndex, colIndex)
                    const state = grid[key] || "empty"
                    return (
                      <td
                        key={col.id ?? `col-${colIndex}`}
                        className="border border-border p-2 cursor-pointer hover:bg-accent/10 transition-colors"
                        onClick={() => cycleCell(row.id, col.id, rowIndex, colIndex)}
                      >
                        <div className="flex items-center justify-center h-8">{renderCell(state)}</div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">Clique nas células para marcar: vazio → ✓ → ✗ → ? → vazio</p>
      </CardContent>
    </Card>
  )
}
