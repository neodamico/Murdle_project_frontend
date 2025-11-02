# Murdle - Mystery Detective Game

Um jogo de mistério inspirado no livro **Murdle** de **G.T. Karber**, desenvolvido com React e integrado a um backend Spring Boot.

## 🎮 Sobre o Jogo

Investigue casos de mistério examinando suspeitos, locais e armas. Use as pistas fornecidas e as tabelas de dedução para descobrir quem cometeu o crime, onde e com qual arma.

## 🚀 Tecnologias

### Frontend (este projeto)
- **React** com Next.js 16
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** components
- **Lucide Icons**

### Backend (separado)
- **Java 21**
- **Spring Boot**
- **REST API**

## 📋 Pré-requisitos

1. **Node.js** 18+ instalado
2. **Backend Spring Boot** rodando em `http://localhost:8080`

## 🔧 Instalação

1. Clone o repositório:
\`\`\`bash
git clone <seu-repositorio>
cd murdle-frontend
\`\`\`

2. Instale as dependências:
\`\`\`bash
npm install
\`\`\`

3. Configure a URL do backend no arquivo `.env.local`:
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
\`\`\`

4. Inicie o servidor de desenvolvimento:
\`\`\`bash
npm run dev
\`\`\`

5. Acesse no navegador:
\`\`\`
http://localhost:3000
\`\`\`

## 🔌 Integração com Backend

O frontend se comunica com o backend Spring Boot através de uma API REST. Certifique-se de que o backend está rodando antes de iniciar o frontend.

### Endpoints utilizados:

- `GET /api/casos` - Lista todos os casos
- `GET /api/casos/{id}` - Busca caso completo por ID
- `POST /api/validar` - Valida a solução do jogador
- `GET /api/suspeitos` - Lista todos os suspeitos (opcional)
- `GET /api/locais` - Lista todos os locais (opcional)
- `GET /api/armas` - Lista todas as armas (opcional)

### Estrutura de Dados:

\`\`\`typescript
// Caso Simples
interface CasoSimples {
  id: number
  titulo: string
}

// Caso Completo
interface CasoCompleto {
  id: number
  titulo: string
  texto: string
  locais: ItemResponse[]
  armas: ItemResponse[]
  suspeitos: ItemResponse[]
  dicas: string[]
}

// Item (Suspeito, Local ou Arma)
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

// Validação
interface ValidacaoRequest {
  casoId: number
  suspeitoId: number
  localId: number
  armaId: number
}

interface ValidacaoResponse {
  acertou: boolean
  mensagem: string
}
\`\`\`

## 🎨 Tema Visual

O projeto utiliza um tema **noir** com:
- Fundo preto profundo
- Tons de cinza escuro
- Acentos em verde esmeralda
- Sombras dramáticas
- Efeitos de brilho nos ícones

## 📦 Build para Produção

\`\`\`bash
npm run build
npm start
\`\`\`

## 🤝 Créditos

- **Inspiração**: Livro Murdle de G.T. Karber
- **Desenvolvedor**: Nelson Damico Junior
- **Propósito**: Demonstração técnica de Spring Boot e Java 21

## 📝 Licença

Este projeto é apenas para fins educacionais e demonstração técnica.
