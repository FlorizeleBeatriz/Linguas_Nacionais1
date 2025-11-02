"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useLinguas } from "@/lib/hooks/use-api"
import { Search, Users, MapPin, Loader2 } from "lucide-react"
import Link from "next/link"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function LanguagesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const { linguas, isLoading, isError } = useLinguas(searchTerm)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Línguas Nacionais</h1>
          <p className="text-muted-foreground">Explore as línguas documentadas pelo Instituto</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Pesquisar línguas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>Erro ao carregar línguas. Verifique a conexão com o banco de dados.</AlertDescription>
          </Alert>
        )}

        {/* Languages Grid */}
        {!isLoading && !isError && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {linguas.map((lang: any) => (
              <Link key={lang.ID_LINGUA} href={`/linguas/${lang.ID_LINGUA}`}>
                <Card className="h-full transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{lang.NOME_OFICIAL}</CardTitle>
                        <CardDescription className="mt-1">{lang.CLASS_LING || "Bantu"}</CardDescription>
                      </div>
                      <Badge
                        variant={
                          lang.STATUS_VITALIDADE === "Ativa"
                            ? "default"
                            : lang.STATUS_VITALIDADE === "Em Risco"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {lang.STATUS_VITALIDADE}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {lang.MORFOLOGIA || "Língua nacional de Moçambique"}
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{Number(lang.NUMERO_FALANTES).toLocaleString()} falantes</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{lang.REGIAO_ORIGEM}</span>
                      </div>
                    </div>
                    {lang.SIS_ESCR_DESN && (
                      <div className="mt-4">
                        <Badge variant="outline">{lang.SIS_ESCR_DESN}</Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {!isLoading && !isError && linguas.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhuma língua encontrada</p>
          </div>
        )}
      </main>
    </div>
  )
}
