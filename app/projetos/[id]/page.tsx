"use client"

import { use } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projects, languages } from "@/lib/data"
import { Calendar, Globe, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Header />
        <main className="container py-8">
          <p>Projeto não encontrado</p>
        </main>
      </div>
    )
  }

  const projectLanguages = languages.filter((lang) => project.languages.includes(lang.id))

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl">{project.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 text-base mt-2">
                      <Calendar className="h-4 w-4" />
                      Início: {new Date(project.startDate).toLocaleDateString("pt-PT")}
                      {project.endDate && ` • Fim: ${new Date(project.endDate).toLocaleDateString("pt-PT")}`}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={
                      project.status === "active" ? "default" : project.status === "completed" ? "secondary" : "outline"
                    }
                  >
                    {project.status === "active" ? "Ativo" : project.status === "completed" ? "Concluído" : "Planeado"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Línguas Envolvidas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {projectLanguages.map((lang) => (
                    <Link key={lang.id} href={`/linguas/${lang.id}`}>
                      <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted">
                        <div>
                          <p className="font-medium">{lang.name}</p>
                          <p className="text-xs text-muted-foreground">{lang.nativeName}</p>
                        </div>
                        <Badge variant="secondary">{lang.speakers.toLocaleString()}</Badge>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
