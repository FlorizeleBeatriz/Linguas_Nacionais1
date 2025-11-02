"use client"

import { use } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { communities, languages } from "@/lib/data"
import { MapPin, Users, Globe, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function CommunityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const community = communities.find((c) => c.id === id)

  if (!community) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Header />
        <main className="container py-8">
          <p>Comunidade não encontrada</p>
        </main>
      </div>
    )
  }

  const communityLanguages = languages.filter((lang) => community.languages.includes(lang.id))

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
                <CardTitle className="text-3xl">{community.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 text-base">
                  <MapPin className="h-4 w-4" />
                  {community.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{community.description}</p>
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
                    População
                  </div>
                  <p className="text-2xl font-bold">{community.population.toLocaleString()}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    Línguas Faladas
                  </div>
                  <div className="space-y-2">
                    {communityLanguages.map((lang) => (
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
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
