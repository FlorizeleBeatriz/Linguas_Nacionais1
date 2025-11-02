"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getCurrentUser } from "@/lib/auth"
import type { User } from "@/lib/auth"
import { languages, communities, resources, projects, contributions } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { Users, Globe, BookOpen, FolderKanban, AlertCircle } from "lucide-react"

export default function ReportsPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
    } else {
      setUser(currentUser)
    }
  }, [router])

  if (!user) return null

  // Calculate statistics
  const totalSpeakers = languages.reduce((sum, lang) => sum + lang.speakers, 0)
  const totalPopulation = communities.reduce((sum, comm) => sum + comm.population, 0)
  const activeProjects = projects.filter((p) => p.status === "active").length
  const pendingContributions = contributions.filter((c) => c.status === "pending").length

  // Language status distribution
  const languageStatusData = [
    { name: "Ativas", value: languages.filter((l) => l.status === "active").length, color: "hsl(var(--primary))" },
    {
      name: "Em Risco",
      value: languages.filter((l) => l.status === "endangered").length,
      color: "hsl(var(--accent))",
    },
    {
      name: "Extintas",
      value: languages.filter((l) => l.status === "extinct").length,
      color: "hsl(var(--destructive))",
    },
  ]

  // Speakers by language
  const speakersData = languages
    .sort((a, b) => b.speakers - a.speakers)
    .slice(0, 5)
    .map((lang) => ({
      name: lang.name,
      falantes: lang.speakers,
    }))

  // Resources by type
  const resourceTypeData = [
    { name: "Livros", value: resources.filter((r) => r.type === "book").length },
    { name: "Áudio", value: resources.filter((r) => r.type === "audio").length },
    { name: "Vídeo", value: resources.filter((r) => r.type === "video").length },
    { name: "Documentos", value: resources.filter((r) => r.type === "document").length },
  ]

  // Project status
  const projectStatusData = [
    { name: "Ativos", value: projects.filter((p) => p.status === "active").length, color: "hsl(var(--primary))" },
    {
      name: "Concluídos",
      value: projects.filter((p) => p.status === "completed").length,
      color: "hsl(var(--chart-2))",
    },
    { name: "Planeados", value: projects.filter((p) => p.status === "planned").length, color: "hsl(var(--muted))" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Relatórios e Estatísticas</h1>
          <p className="text-muted-foreground">Análise detalhada dos dados da plataforma</p>
        </div>

        {/* Overview Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total de Falantes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSpeakers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Todas as línguas documentadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Línguas Documentadas</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{languages.length}</div>
              <p className="text-xs text-muted-foreground">
                {languages.filter((l) => l.status === "active").length} ativas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Recursos Disponíveis</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{resources.length}</div>
              <p className="text-xs text-muted-foreground">Materiais educacionais</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProjects}</div>
              <p className="text-xs text-muted-foreground">De {projects.length} totais</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="languages" className="space-y-6">
          <TabsList>
            <TabsTrigger value="languages">Línguas</TabsTrigger>
            <TabsTrigger value="resources">Recursos</TabsTrigger>
            <TabsTrigger value="projects">Projetos</TabsTrigger>
            <TabsTrigger value="contributions">Contribuições</TabsTrigger>
          </TabsList>

          <TabsContent value="languages" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Falantes por Língua</CardTitle>
                  <CardDescription>Top 5 línguas mais faladas</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={speakersData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="falantes" fill="hsl(var(--primary))" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Estado das Línguas</CardTitle>
                  <CardDescription>Distribuição por estado de conservação</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={languageStatusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {languageStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Análise Detalhada</CardTitle>
                <CardDescription>Informações sobre todas as línguas documentadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {languages.map((lang) => (
                    <div key={lang.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div>
                            <p className="font-medium">{lang.name}</p>
                            <p className="text-sm text-muted-foreground">{lang.nativeName}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-sm font-medium">{lang.speakers.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">falantes</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{lang.regions.length}</p>
                          <p className="text-xs text-muted-foreground">regiões</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recursos por Tipo</CardTitle>
                  <CardDescription>Distribuição de materiais educacionais</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={resourceTypeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="hsl(var(--accent))" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recursos por Língua</CardTitle>
                  <CardDescription>Disponibilidade de materiais</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {languages.map((lang) => {
                      const langResources = resources.filter((r) => r.language === lang.id)
                      return (
                        <div key={lang.id} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{lang.name}</span>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-32 rounded-full bg-muted">
                              <div
                                className="h-2 rounded-full bg-primary"
                                style={{ width: `${(langResources.length / resources.length) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground">{langResources.length}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Estado dos Projetos</CardTitle>
                  <CardDescription>Distribuição por estado de execução</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={projectStatusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {projectStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Projetos Recentes</CardTitle>
                  <CardDescription>Últimos projetos iniciados</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {projects
                      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
                      .slice(0, 5)
                      .map((project) => (
                        <div key={project.id} className="flex items-start justify-between rounded-lg border p-3">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{project.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Início: {new Date(project.startDate).toLocaleDateString("pt-PT")}
                            </p>
                          </div>
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              project.status === "active"
                                ? "bg-primary/10 text-primary"
                                : project.status === "completed"
                                  ? "bg-secondary text-secondary-foreground"
                                  : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {project.status === "active"
                              ? "Ativo"
                              : project.status === "completed"
                                ? "Concluído"
                                : "Planeado"}
                          </span>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contributions" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Estado das Contribuições</CardTitle>
                  <CardDescription>Análise de contribuições de utilizadores</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Pendentes</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 rounded-full bg-muted">
                          <div
                            className="h-2 rounded-full bg-yellow-500"
                            style={{
                              width: `${(contributions.filter((c) => c.status === "pending").length / contributions.length) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {contributions.filter((c) => c.status === "pending").length}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Aprovadas</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 rounded-full bg-muted">
                          <div
                            className="h-2 rounded-full bg-green-500"
                            style={{
                              width: `${(contributions.filter((c) => c.status === "approved").length / contributions.length) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {contributions.filter((c) => c.status === "approved").length}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Rejeitadas</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 rounded-full bg-muted">
                          <div
                            className="h-2 rounded-full bg-red-500"
                            style={{
                              width: `${(contributions.filter((c) => c.status === "rejected").length / contributions.length) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {contributions.filter((c) => c.status === "rejected").length}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {pendingContributions > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                      Ação Necessária
                    </CardTitle>
                    <CardDescription>Contribuições aguardando revisão</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-lg bg-yellow-500/10 p-4 border border-yellow-500/20">
                      <p className="text-sm font-medium">
                        Existem {pendingContributions} contribuições pendentes que precisam de revisão
                      </p>
                      {user.role === "admin" && (
                        <p className="text-xs text-muted-foreground mt-2">
                          Acesse o painel administrativo para revisar as contribuições
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
