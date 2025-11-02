"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { communities, languages } from "@/lib/data"
import { Search, MapPin, Users } from "lucide-react"
import Link from "next/link"

export default function CommunitiesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCommunities = communities.filter(
    (comm) =>
      comm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comm.location.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Comunidades Linguísticas</h1>
          <p className="text-muted-foreground">Conheça as comunidades que falam as línguas nacionais</p>
        </div>

        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Pesquisar comunidades..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCommunities.map((community) => {
            const communityLanguages = languages.filter((lang) => community.languages.includes(lang.id))
            return (
              <Link key={community.id} href={`/comunidades/${community.id}`}>
                <Card className="h-full transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <CardTitle>{community.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {community.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{community.description}</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{community.population.toLocaleString()} habitantes</span>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-2">Línguas faladas:</p>
                        <div className="flex flex-wrap gap-2">
                          {communityLanguages.map((lang) => (
                            <Badge key={lang.id} variant="secondary">
                              {lang.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {filteredCommunities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhuma comunidade encontrada</p>
          </div>
        )}
      </main>
    </div>
  )
}
