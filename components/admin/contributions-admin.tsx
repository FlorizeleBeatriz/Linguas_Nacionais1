"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { contributions } from "@/lib/data"
import type { Contribution } from "@/lib/data"
import { Check, X } from "lucide-react"

export function ContributionsAdmin() {
  const [contributionsList, setContributionsList] = useState<Contribution[]>(contributions)

  const handleApprove = (id: string) => {
    setContributionsList(contributionsList.map((c) => (c.id === id ? { ...c, status: "approved" } : c)))
  }

  const handleReject = (id: string) => {
    setContributionsList(contributionsList.map((c) => (c.id === id ? { ...c, status: "rejected" } : c)))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Gerir Contribuições</h2>
        <p className="text-muted-foreground">Aprovar ou rejeitar contribuições de utilizadores</p>
      </div>

      <div className="space-y-4">
        {contributionsList.map((contribution) => (
          <Card key={contribution.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg capitalize">{contribution.type}</CardTitle>
                  <CardDescription>
                    Por {contribution.userName} • {new Date(contribution.date).toLocaleDateString("pt-PT")}
                  </CardDescription>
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
              <p className="text-sm mb-4">{contribution.content}</p>
              {contribution.status === "pending" && (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleApprove(contribution.id)}>
                    <Check className="mr-2 h-4 w-4" />
                    Aprovar
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleReject(contribution.id)}>
                    <X className="mr-2 h-4 w-4" />
                    Rejeitar
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {contributionsList.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhuma contribuição encontrada</p>
          </div>
        )}
      </div>
    </div>
  )
}
