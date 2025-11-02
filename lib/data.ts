// Mock data for the application
export interface Language {
  id: string
  name: string
  nativeName: string
  family: string
  speakers: number
  regions: string[]
  status: "active" | "endangered" | "extinct"
  description: string
  writingSystem: string
}

export interface Community {
  id: string
  name: string
  location: string
  population: number
  languages: string[]
  description: string
}

export interface Resource {
  id: string
  title: string
  type: "book" | "audio" | "video" | "document"
  language: string
  description: string
  url: string
  uploadDate: string
}

export interface Project {
  id: string
  name: string
  description: string
  languages: string[]
  status: "active" | "completed" | "planned"
  startDate: string
  endDate?: string
}

export interface Contribution {
  id: string
  userId: string
  userName: string
  type: "translation" | "resource" | "correction" | "suggestion"
  content: string
  status: "pending" | "approved" | "rejected"
  date: string
}

// Mock data
export const languages: Language[] = [
  {
    id: "1",
    name: "Umbundu",
    nativeName: "Úmbúndú",
    family: "Bantu",
    speakers: 6000000,
    regions: ["Huambo", "Bié", "Benguela"],
    status: "active",
    description: "Língua bantu falada principalmente no planalto central de Angola",
    writingSystem: "Latino",
  },
  {
    id: "2",
    name: "Kimbundu",
    nativeName: "Kimbundu",
    family: "Bantu",
    speakers: 3000000,
    regions: ["Luanda", "Bengo", "Malanje"],
    status: "active",
    description: "Língua bantu falada na região norte de Angola",
    writingSystem: "Latino",
  },
  {
    id: "3",
    name: "Kikongo",
    nativeName: "Kikongo",
    family: "Bantu",
    speakers: 500000,
    regions: ["Zaire", "Uíge", "Cabinda"],
    status: "active",
    description: "Língua bantu falada no norte de Angola",
    writingSystem: "Latino",
  },
]

export const communities: Community[] = [
  {
    id: "1",
    name: "Comunidade Ovimbundu",
    location: "Planalto Central",
    population: 6000000,
    languages: ["1"],
    description: "Maior grupo étnico de Angola",
  },
  {
    id: "2",
    name: "Comunidade Ambundu",
    location: "Norte de Angola",
    population: 3000000,
    languages: ["2"],
    description: "Grupo étnico predominante na região de Luanda",
  },
]

export const resources: Resource[] = [
  {
    id: "1",
    title: "Gramática Umbundu",
    type: "book",
    language: "1",
    description: "Guia completo de gramática da língua Umbundu",
    url: "/resources/umbundu-grammar.pdf",
    uploadDate: "2024-01-15",
  },
  {
    id: "2",
    title: "Dicionário Kimbundu-Português",
    type: "document",
    language: "2",
    description: "Dicionário bilíngue Kimbundu-Português",
    url: "/resources/kimbundu-dict.pdf",
    uploadDate: "2024-02-20",
  },
]

export const projects: Project[] = [
  {
    id: "1",
    name: "Digitalização de Línguas Nacionais",
    description: "Projeto para criar recursos digitais para línguas nacionais",
    languages: ["1", "2", "3"],
    status: "active",
    startDate: "2024-01-01",
  },
  {
    id: "2",
    name: "Preservação de Línguas em Risco",
    description: "Documentação de línguas ameaçadas de extinção",
    languages: ["3"],
    status: "active",
    startDate: "2023-06-01",
  },
]

export const contributions: Contribution[] = [
  {
    id: "1",
    userId: "3",
    userName: "Maria Santos",
    type: "translation",
    content: 'Tradução de "olá" em Umbundu: "Wakulala"',
    status: "pending",
    date: "2024-03-15",
  },
]
