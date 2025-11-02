"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useLinguas, createLingua, updateLingua, deleteLingua } from "@/lib/hooks/use-api"
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function LanguagesAdmin() {
  const { linguas, isLoading, isError, mutate } = useLinguas()
  const { toast } = useToast()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingLanguage, setEditingLanguage] = useState<any | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    nome_oficial: "",
    regiao_origem: "",
    numero_falantes: 0,
    status_vitalidade: "Ativa",
    sis_escr_desn: "",
    morfologia: "",
    sintaxe: "",
    class_ling: "",
    corpo_lexical: "",
    fonologia: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (editingLanguage) {
        await updateLingua(editingLanguage.ID_LINGUA, formData)
        toast({
          title: "Sucesso",
          description: "Língua atualizada com sucesso",
        })
      } else {
        await createLingua(formData)
        toast({
          title: "Sucesso",
          description: "Língua criada com sucesso",
        })
      }

      mutate()
      resetForm()
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message || "Erro ao salvar língua",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (language: any) => {
    setEditingLanguage(language)
    setFormData({
      nome_oficial: language.NOME_OFICIAL,
      regiao_origem: language.REGIAO_ORIGEM,
      numero_falantes: language.NUMERO_FALANTES,
      status_vitalidade: language.STATUS_VITALIDADE,
      sis_escr_desn: language.SIS_ESCR_DESN || "",
      morfologia: language.MORFOLOGIA || "",
      sintaxe: language.SINTAXE || "",
      class_ling: language.CLASS_LING || "",
      corpo_lexical: language.CORPO_LEXICAL || "",
      fonologia: language.FONOLOGIA || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja eliminar esta língua?")) {
      try {
        await deleteLingua(id)
        toast({
          title: "Sucesso",
          description: "Língua eliminada com sucesso",
        })
        mutate()
      } catch (error: any) {
        toast({
          title: "Erro",
          description: error.message || "Erro ao eliminar língua",
          variant: "destructive",
        })
      }
    }
  }

  const resetForm = () => {
    setFormData({
      nome_oficial: "",
      regiao_origem: "",
      numero_falantes: 0,
      status_vitalidade: "Ativa",
      sis_escr_desn: "",
      morfologia: "",
      sintaxe: "",
      class_ling: "",
      corpo_lexical: "",
      fonologia: "",
    })
    setEditingLanguage(null)
    setIsDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Gerir Línguas</h2>
          <p className="text-muted-foreground">Adicionar, editar ou eliminar línguas</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => resetForm()}>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Língua
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingLanguage ? "Editar Língua" : "Adicionar Nova Língua"}</DialogTitle>
              <DialogDescription>Preencha os detalhes da língua</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nome_oficial">Nome Oficial</Label>
                  <Input
                    id="nome_oficial"
                    value={formData.nome_oficial}
                    onChange={(e) => setFormData({ ...formData, nome_oficial: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="regiao_origem">Região de Origem</Label>
                  <Input
                    id="regiao_origem"
                    value={formData.regiao_origem}
                    onChange={(e) => setFormData({ ...formData, regiao_origem: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="numero_falantes">Número de Falantes</Label>
                  <Input
                    id="numero_falantes"
                    type="number"
                    value={formData.numero_falantes}
                    onChange={(e) => setFormData({ ...formData, numero_falantes: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status_vitalidade">Estado de Vitalidade</Label>
                  <Select
                    value={formData.status_vitalidade}
                    onValueChange={(value) => setFormData({ ...formData, status_vitalidade: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ativa">Ativa</SelectItem>
                      <SelectItem value="Em Risco">Em Risco</SelectItem>
                      <SelectItem value="Extinta">Extinta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="sis_escr_desn">Sistema de Escrita</Label>
                  <Input
                    id="sis_escr_desn"
                    value={formData.sis_escr_desn}
                    onChange={(e) => setFormData({ ...formData, sis_escr_desn: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="class_ling">Classificação Linguística</Label>
                  <Input
                    id="class_ling"
                    value={formData.class_ling}
                    onChange={(e) => setFormData({ ...formData, class_ling: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="morfologia">Morfologia</Label>
                  <Input
                    id="morfologia"
                    value={formData.morfologia}
                    onChange={(e) => setFormData({ ...formData, morfologia: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sintaxe">Sintaxe</Label>
                  <Input
                    id="sintaxe"
                    value={formData.sintaxe}
                    onChange={(e) => setFormData({ ...formData, sintaxe: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="corpo_lexical">Corpo Lexical</Label>
                  <Input
                    id="corpo_lexical"
                    value={formData.corpo_lexical}
                    onChange={(e) => setFormData({ ...formData, corpo_lexical: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fonologia">Fonologia</Label>
                  <Input
                    id="fonologia"
                    value={formData.fonologia}
                    onChange={(e) => setFormData({ ...formData, fonologia: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={resetForm} disabled={isSubmitting}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />A processar...
                    </>
                  ) : editingLanguage ? (
                    "Atualizar"
                  ) : (
                    "Adicionar"
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {isError && (
        <Alert variant="destructive">
          <AlertDescription>Erro ao carregar línguas. Verifique a conexão com o banco de dados.</AlertDescription>
        </Alert>
      )}

      {!isLoading && !isError && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {linguas.map((language: any) => (
            <Card key={language.ID_LINGUA}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{language.NOME_OFICIAL}</CardTitle>
                    <CardDescription>{language.REGIAO_ORIGEM}</CardDescription>
                  </div>
                  <Badge
                    variant={
                      language.STATUS_VITALIDADE === "Ativa"
                        ? "default"
                        : language.STATUS_VITALIDADE === "Em Risco"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {language.STATUS_VITALIDADE}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {language.MORFOLOGIA || "Sem descrição"}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {Number(language.NUMERO_FALANTES).toLocaleString()} falantes
                  </span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(language)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDelete(language.ID_LINGUA)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!isLoading && !isError && linguas.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhuma língua cadastrada</p>
        </div>
      )}
    </div>
  )
}
