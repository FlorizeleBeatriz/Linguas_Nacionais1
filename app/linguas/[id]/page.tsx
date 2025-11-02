"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, MapPin, BookOpen, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

// Mantenha suas interfaces existentes
interface Language {
  id: string
  name: string
  nativeName: string
  description: string
  speakers: number
  regions: string[]
  family: string
  writingSystem: string
  status: string
}

interface Resource {
  id: string
  title: string
  description: string
  type: string
  uploadDate: string
  language: string
}

export default function LanguageDetailPage({ params }: { params: { id: string } }) {
  const [language, setLanguage] = useState<Language | null>(null)
  const [languageResources, setLanguageResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function fetchData() {
      try {
        // Buscar dados da língua
        const langResponse = await fetch(`/api/linguas/${params.id}`)
        if (langResponse.ok) {
          const langData = await langResponse.json()
          setLanguage(langData)
        }

        // Buscar recursos (você pode criar uma API similar para recursos)
        // Por enquanto, mantemos os dados mockados ou vazios
        setLanguageResources([])

      } catch (error) {
        console.error('Erro ao carregar dados:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Header />
        <main className="container py-8">
          <p>Carregando...</p>
        </main>
      </div>
    )
  }

  if (!language) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Header />
        <main className="container py-8">
          <p>Língua não encontrada</p>
        </main>
      </div>
    )
  }

  // O RESTANTE DO SEU CÓDIGO JSX PERMANECE EXATAMENTE IGUAL!
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl">{language.name}</CardTitle>
                    <CardDescription className="text-lg mt-2">{language.nativeName}</CardDescription>
                  </div>
                  <Badge
                    variant={
                      language.status === "active"
                        ? "default"
                        : language.status === "endangered"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {language.status === "active" ? "Ativa" : language.status === "endangered" ? "Em Risco" : "Extinta"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{language.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recursos Disponíveis</CardTitle>
                <CardDescription>Materiais educacionais para esta língua</CardDescription>
              </CardHeader>
              <CardContent>
                {languageResources.length > 0 ? (
                  <div className="space-y-4">
                    {languageResources.map((resource) => (
                      <div key={resource.id} className="flex items-start gap-3 rounded-lg border p-4">
                        <BookOpen className="h-5 w-5 text-primary mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-medium">{resource.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <Badge variant="outline" className="capitalize">
                              {resource.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(resource.uploadDate).toLocaleDateString("pt-PT")}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Nenhum recurso disponível para esta língua</p>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    Falantes
                  </div>
                  <p className="text-2xl font-bold">{language.speakers.toLocaleString()}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-1">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    Regiões
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {language.regions.map((region) => (
                      <Badge key={region} variant="secondary">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-1">Família Linguística</p>
                  <Badge>{language.family}</Badge>
                </div>

                <div>
                  <p className="text-sm font-medium mb-1">Sistema de Escrita</p>
                  <p className="text-sm text-muted-foreground">{language.writingSystem}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}