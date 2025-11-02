"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { communities } from "@/lib/data"
import type { Community } from "@/lib/data"
import { Plus, Pencil, Trash2 } from "lucide-react"

export function CommunitiesAdmin() {
  const [communitiesList, setCommunitiesList] = useState<Community[]>(communities)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCommunity, setEditingCommunity] = useState<Community | null>(null)
  const [formData, setFormData] = useState<Partial<Community>>({
    name: "",
    location: "",
    population: 0,
    languages: [],
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingCommunity) {
      setCommunitiesList(
        communitiesList.map((comm) => (comm.id === editingCommunity.id ? { ...comm, ...formData } : comm)),
      )
    } else {
      const newCommunity: Community = {
        id: String(communitiesList.length + 1),
        name: formData.name || "",
        location: formData.location || "",
        population: formData.population || 0,
        languages: formData.languages || [],
        description: formData.description || "",
      }
      setCommunitiesList([...communitiesList, newCommunity])
    }

    resetForm()
  }

  const handleEdit = (community: Community) => {
    setEditingCommunity(community)
    setFormData(community)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja eliminar esta comunidade?")) {
      setCommunitiesList(communitiesList.filter((comm) => comm.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      location: "",
      population: 0,
      languages: [],
      description: "",
    })
    setEditingCommunity(null)
    setIsDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Gerir Comunidades</h2>
          <p className="text-muted-foreground">Adicionar, editar ou eliminar comunidades</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => resetForm()}>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Comunidade
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingCommunity ? "Editar Comunidade" : "Adicionar Nova Comunidade"}</DialogTitle>
              <DialogDescription>Preencha os detalhes da comunidade</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="location">Localização</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="population">População</Label>
                  <Input
                    id="population"
                    type="number"
                    value={formData.population}
                    onChange={(e) => setFormData({ ...formData, population: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  required
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancelar
                </Button>
                <Button type="submit">{editingCommunity ? "Atualizar" : "Adicionar"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {communitiesList.map((community) => (
          <Card key={community.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{community.name}</CardTitle>
                  <CardDescription>{community.location}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(community)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(community.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{community.description}</p>
              <div className="text-sm font-medium">{community.population.toLocaleString()} habitantes</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
