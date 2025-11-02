"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { languages } from "@/lib/data"
import { ArrowLeftRight, Users, MapPin, Globe } from "lucide-react"

export default function ComparadorPage() {
  const [language1, setLanguage1] = useState<string>("")
  const [language2, setLanguage2] = useState<string>("")

  const lang1 = languages.find((l) => l.id === language1)
  const lang2 = languages.find((l) => l.id === language2)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Comparador de Línguas</h1>
          <p className="text-muted-foreground">Compare características de diferentes línguas nacionais</p>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Select value={language1} onValueChange={setLanguage1}>
            <SelectTrigger className="w-[250px]">
              <SelectValue placeholder="Selecione a primeira língua" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.id} value={lang.id} disabled={lang.id === language2}>
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <ArrowLeftRight className="h-5 w-5 text-muted-foreground" />

          <Select value={language2} onValueChange={setLanguage2}>
            <SelectTrigger className="w-[250px]">
              <SelectValue placeholder="Selecione a segunda língua" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.id} value={lang.id} disabled={lang.id === language1}>
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {lang1 && lang2 ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{lang1.name}</CardTitle>
                <CardDescription>{lang1.nativeName}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    Falantes
                  </div>
                  <p className="text-2xl font-bold">{lang1.speakers.toLocaleString()}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    Regiões
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lang1.regions.map((region) => (
                      <Badge key={region} variant="secondary">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    Família Linguística
                  </div>
                  <Badge>{lang1.family}</Badge>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Estado</p>
                  <Badge
                    variant={
                      lang1.status === "active"
                        ? "default"
                        : lang1.status === "endangered"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {lang1.status === "active" ? "Ativa" : lang1.status === "endangered" ? "Em Risco" : "Extinta"}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Sistema de Escrita</p>
                  <p className="text-sm text-muted-foreground">{lang1.writingSystem}</p>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Descrição</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{lang1.description}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{lang2.name}</CardTitle>
                <CardDescription>{lang2.nativeName}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    Falantes
                  </div>
                  <p className="text-2xl font-bold">{lang2.speakers.toLocaleString()}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    Regiões
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lang2.regions.map((region) => (
                      <Badge key={region} variant="secondary">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    Família Linguística
                  </div>
                  <Badge>{lang2.family}</Badge>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Estado</p>
                  <Badge
                    variant={
                      lang2.status === "active"
                        ? "default"
                        : lang2.status === "endangered"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {lang2.status === "active" ? "Ativa" : lang2.status === "endangered" ? "Em Risco" : "Extinta"}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Sistema de Escrita</p>
                  <p className="text-sm text-muted-foreground">{lang2.writingSystem}</p>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Descrição</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{lang2.description}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Selecione duas línguas para comparar</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
