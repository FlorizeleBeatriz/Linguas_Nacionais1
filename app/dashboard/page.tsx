"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getCurrentUser } from "@/lib/auth"
import type { User } from "@/lib/auth"
import { languages, communities, resources, projects, contributions } from "@/lib/data"
import { Globe, Users, BookOpen, FolderKanban, TrendingUp, Clock, Heart } from "lucide-react"

export default function DashboardPage() {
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

  const userContributions = contributions.filter((c) => c.userId === user.id)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-6 md:py-8">
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Bem-vindo, {user.name}</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Perfil: <span className="capitalize font-medium">{user.role}</span>
          </p>
        </div>

        <Card className="mb-6 md:mb-8 border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
              <Heart className="h-5 w-5 md:h-6 md:w-6 text-primary" />
              Deseja fazer uma contribuição?
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              Ajude-nos a preservar e promover as línguas nacionais de Moçambique. Suas contribuições são valiosas!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/contribuicoes">Sim, quero contribuir</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                <Link href="/contribuicoes">Explorar Contribuições</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4 mb-6 md:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs md:text-sm font-medium">Línguas</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-2xl font-bold">{languages.length}</div>
              <p className="text-xs text-muted-foreground">Documentadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs md:text-sm font-medium">Comunidades</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-2xl font-bold">{communities.length}</div>
              <p className="text-xs text-muted-foreground">Registradas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs md:text-sm font-medium">Recursos</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-2xl font-bold">{resources.length}</div>
              <p className="text-xs text-muted-foreground">Disponíveis</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs md:text-sm font-medium">Projetos</CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-2xl font-bold">
                {projects.filter((p) => p.status === "active").length}
              </div>
              <p className="text-xs text-muted-foreground">Ativos</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <Clock className="h-5 w-5" />
                Atividade Recente
              </CardTitle>
              <CardDescription className="text-sm">Últimas atualizações na plataforma</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-primary/10 p-2 shrink-0">
                    <Globe className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Nova língua adicionada</p>
                    <p className="text-xs text-muted-foreground truncate">Kikongo foi documentado</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-primary/10 p-2 shrink-0">
                    <BookOpen className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Novo recurso disponível</p>
                    <p className="text-xs text-muted-foreground truncate">Dicionário Kimbundu-Português</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-primary/10 p-2 shrink-0">
                    <FolderKanban className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Projeto atualizado</p>
                    <p className="text-xs text-muted-foreground truncate">Digitalização de Línguas Nacionais</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Contributions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <TrendingUp className="h-5 w-5" />
                Minhas Contribuições
              </CardTitle>
              <CardDescription className="text-sm">Suas contribuições para a plataforma</CardDescription>
            </CardHeader>
            <CardContent>
              {userContributions.length > 0 ? (
                <div className="space-y-4">
                  {userContributions.map((contrib) => (
                    <div key={contrib.id} className="flex items-start gap-3">
                      <div className="rounded-full bg-primary/10 p-2 shrink-0">
                        <BookOpen className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium capitalize">{contrib.type}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2">{contrib.content}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Status:{" "}
                          <span
                            className={
                              contrib.status === "approved"
                                ? "text-green-600"
                                : contrib.status === "rejected"
                                  ? "text-red-600"
                                  : "text-yellow-600"
                            }
                          >
                            {contrib.status === "approved"
                              ? "Aprovado"
                              : contrib.status === "rejected"
                                ? "Rejeitado"
                                : "Pendente"}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-sm text-muted-foreground mb-4">Você ainda não fez nenhuma contribuição</p>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/contribuicoes">Fazer primeira contribuição</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
