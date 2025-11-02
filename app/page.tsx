import { Search, BookOpen } from "lucide-react"
import { CaseList } from "@/components/case-list"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Search className="h-8 w-8 text-accent drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground drop-shadow-sm">Murdle</h1>
                <p className="text-xs text-muted-foreground">Mystery Detective Game</p>
              </div>
            </div>
            <BookOpen className="h-6 w-6 text-muted-foreground" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Introduction */}
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-semibold text-foreground text-balance">Selecione um Caso para Investigar</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Examine as evidências, interrogue os suspeitos e descubra quem cometeu o crime, onde e com qual arma.
            </p>
          </div>

          {/* Case List */}
          <CaseList />

          {/* Credits */}
          <div className="text-center space-y-2 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              Inspirado pelo livro <span className="font-semibold text-accent">Murdle</span> de{" "}
              <span className="font-semibold text-accent">G.T. Karber</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Este site é apenas para demonstrações técnicas de uso de Spring Boot e Java 21
            </p>
          </div>
        </div>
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
