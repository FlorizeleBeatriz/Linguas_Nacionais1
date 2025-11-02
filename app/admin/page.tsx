"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getCurrentUser } from "@/lib/auth"
import type { User } from "@/lib/auth"
import { LanguagesAdmin } from "@/components/admin/languages-admin"
import { CommunitiesAdmin } from "@/components/admin/communities-admin"
import { ResourcesAdmin } from "@/components/admin/resources-admin"
import { ProjectsAdmin } from "@/components/admin/projects-admin"
import { ContributionsAdmin } from "@/components/admin/contributions-admin"

export default function AdminPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
    } else if (currentUser.role !== "admin") {
      router.push("/dashboard")
    } else {
      setUser(currentUser)
    }
  }, [router])

  if (!user || user.role !== "admin") return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Painel Administrativo</h1>
          <p className="text-muted-foreground">Gerir todos os recursos da plataforma</p>
        </div>

        <Tabs defaultValue="languages" className="space-y-6">
          <TabsList>
            <TabsTrigger value="languages">Línguas</TabsTrigger>
            <TabsTrigger value="communities">Comunidades</TabsTrigger>
            <TabsTrigger value="resources">Recursos</TabsTrigger>
            <TabsTrigger value="projects">Projetos</TabsTrigger>
            <TabsTrigger value="contributions">Contribuições</TabsTrigger>
          </TabsList>

          <TabsContent value="languages">
            <LanguagesAdmin />
          </TabsContent>

          <TabsContent value="communities">
            <CommunitiesAdmin />
          </TabsContent>

          <TabsContent value="resources">
            <ResourcesAdmin />
          </TabsContent>

          <TabsContent value="projects">
            <ProjectsAdmin />
          </TabsContent>

          <TabsContent value="contributions">
            <ContributionsAdmin />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
