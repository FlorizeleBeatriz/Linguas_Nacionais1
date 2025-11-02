"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { getCurrentUser } from "@/lib/auth"
import type { User } from "@/lib/auth"
import { contributions } from "@/lib/data"
import type { Contribution } from "@/lib/data"
import { Plus } from "lucide-react"

export default function ContributionsPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [contributionsList, setContributionsList] = useState<Contribution[]>(contributions)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    type: "translation" as Contribution["type"],
    content: "",
  })

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
    } else {
      setUser(currentUser)
    }
  }, [router])

  if (!user) return null

  const userContributions = contributionsList.filter((c) => c.userId === user.id)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newContribution: Contribution = {
      id: String(contributionsList.length + 1),
      userId: user.id,
      userName: user.name,
      type: formData.type,
      content: formData.content,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
    }

    setContributionsList([...contributionsList, newContribution])
    setFormData({ type: "translation", content: "" })
    setIsDialogOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Minhas Contribuições</h1>
            <p className="text-muted-foreground">Gerir e adicionar contribuições para a plataforma</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nova Contribuição
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar Contribuição</DialogTitle>
                <DialogDescription>Partilhe o seu conhecimento sobre línguas nacionais</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Contribuição</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value as Contribution["type"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="translation">Tradução</SelectItem>
                      <SelectItem value="resource">Recurso</SelectItem>
                      <SelectItem value="correction">Correção</SelectItem>
                      <SelectItem value="suggestion">Sugestão</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Conteúdo</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows={6}
                    placeholder="Descreva a sua contribuição..."
                    required
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Submeter</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-4">
          {userContributions.length > 0 ? (
            userContributions.map((contribution) => (
              <Card key={contribution.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg capitalize">{contribution.type}</CardTitle>
                      <CardDescription>{new Date(contribution.date).toLocaleDateString("pt-PT")}</CardDescription>
                    </div>
                    <Badge
                      variant={
                        contribution.status === "approved"
                          ? "default"
                          : contribution.status === "rejected"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {contribution.status === "approved"
                        ? "Aprovado"
                        : contribution.status === "rejected"
                          ? "Rejeitado"
                          : "Pendente"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{contribution.content}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">Ainda não fez nenhuma contribuição</p>
                <Button className="mt-4" onClick={() => setIsDialogOpen(true)}>
                  Fazer Primeira Contribuição
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
