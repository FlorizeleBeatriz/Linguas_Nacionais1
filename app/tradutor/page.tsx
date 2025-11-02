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
import { getCurrentUser } from "@/lib/auth"
import type { User } from "@/lib/auth"
import { languages } from "@/lib/data"
import { ArrowLeftRight, Copy, Volume2, BookOpen } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function TranslatorPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [user, setUser] = useState<User | null>(null)
  const [sourceLanguage, setSourceLanguage] = useState<string>("")
  const [targetLanguage, setTargetLanguage] = useState<string>("")
  const [sourceText, setSourceText] = useState<string>("")
  const [translatedText, setTranslatedText] = useState<string>("")
  const [isTranslating, setIsTranslating] = useState(false)
  const [translationHistory, setTranslationHistory] = useState<
    Array<{ source: string; target: string; sourceText: string; translatedText: string; date: string }>
  >([])

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
    } else if (currentUser.role !== "specialist") {
      router.push("/dashboard")
    } else {
      setUser(currentUser)
    }
  }, [router])

  if (!user || user.role !== "specialist") return null

  const handleTranslate = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!sourceLanguage || !targetLanguage || !sourceText) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos",
        variant: "destructive",
      })
      return
    }

    setIsTranslating(true)

    // Simulate translation (in a real app, this would call an API)
    setTimeout(() => {
      const mockTranslation = `[Tradução simulada de ${languages.find((l) => l.id === sourceLanguage)?.name} para ${languages.find((l) => l.id === targetLanguage)?.name}]\n\n${sourceText}`

      setTranslatedText(mockTranslation)
      setIsTranslating(false)

      // Add to history
      const newHistoryItem = {
        source: sourceLanguage,
        target: targetLanguage,
        sourceText,
        translatedText: mockTranslation,
        date: new Date().toISOString(),
      }
      setTranslationHistory([newHistoryItem, ...translationHistory.slice(0, 4)])

      toast({
        title: "Tradução concluída",
        description: "O texto foi traduzido com sucesso",
      })
    }, 1500)
  }

  const handleSwapLanguages = () => {
    const temp = sourceLanguage
    setSourceLanguage(targetLanguage)
    setTargetLanguage(temp)
    setSourceText(translatedText)
    setTranslatedText(sourceText)
  }

  const handleCopyTranslation = () => {
    navigator.clipboard.writeText(translatedText)
    toast({
      title: "Copiado",
      description: "Tradução copiada para a área de transferência",
    })
  }

  const sourceLang = languages.find((l) => l.id === sourceLanguage)
  const targetLang = languages.find((l) => l.id === targetLanguage)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Tradutor de Línguas Nacionais</h1>
          <p className="text-muted-foreground">Ferramenta exclusiva para especialistas em linguística</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tradutor</CardTitle>
                <CardDescription>Traduza entre línguas nacionais de Angola</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTranslate} className="space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Língua de origem" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.id} value={lang.id} disabled={lang.id === targetLanguage}>
                            {lang.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={handleSwapLanguages}
                      disabled={!sourceLanguage || !targetLanguage}
                    >
                      <ArrowLeftRight className="h-4 w-4" />
                    </Button>

                    <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Língua de destino" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.id} value={lang.id} disabled={lang.id === sourceLanguage}>
                            {lang.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="sourceText">Texto Original {sourceLang && `(${sourceLang.name})`}</Label>
                      <Textarea
                        id="sourceText"
                        value={sourceText}
                        onChange={(e) => setSourceText(e.target.value)}
                        placeholder="Digite o texto para traduzir..."
                        rows={10}
                        className="resize-none"
                      />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{sourceText.length} caracteres</span>
                        {sourceText && (
                          <Button type="button" variant="ghost" size="sm">
                            <Volume2 className="h-3 w-3 mr-1" />
                            Ouvir
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="translatedText">Tradução {targetLang && `(${targetLang.name})`}</Label>
                      <Textarea
                        id="translatedText"
                        value={translatedText}
                        readOnly
                        placeholder="A tradução aparecerá aqui..."
                        rows={10}
                        className="resize-none bg-muted/50"
                      />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{translatedText.length} caracteres</span>
                        {translatedText && (
                          <div className="flex gap-2">
                            <Button type="button" variant="ghost" size="sm" onClick={handleCopyTranslation}>
                              <Copy className="h-3 w-3 mr-1" />
                              Copiar
                            </Button>
                            <Button type="button" variant="ghost" size="sm">
                              <Volume2 className="h-3 w-3 mr-1" />
                              Ouvir
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={isTranslating || !sourceText}>
                    {isTranslating ? "A traduzir..." : "Traduzir"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {translationHistory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Histórico de Traduções</CardTitle>
                  <CardDescription>Suas traduções recentes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {translationHistory.map((item, index) => {
                      const srcLang = languages.find((l) => l.id === item.source)
                      const tgtLang = languages.find((l) => l.id === item.target)
                      return (
                        <div key={index} className="rounded-lg border p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2 text-sm font-medium">
                              <span>{srcLang?.name}</span>
                              <ArrowLeftRight className="h-3 w-3 text-muted-foreground" />
                              <span>{tgtLang?.name}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {new Date(item.date).toLocaleString("pt-PT")}
                            </span>
                          </div>
                          <div className="grid gap-2 md:grid-cols-2 text-sm">
                            <div>
                              <p className="text-muted-foreground line-clamp-2">{item.sourceText}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground line-clamp-2">{item.translatedText}</p>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recursos de Tradução</CardTitle>
                <CardDescription>Ferramentas úteis para especialistas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Dicionários
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Gramáticas
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Guias de Pronúncia
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Traduções hoje</p>
                  <p className="text-2xl font-bold">{translationHistory.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pares de línguas</p>
                  <p className="text-2xl font-bold">{languages.length * (languages.length - 1)}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dicas</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Verifique o contexto cultural ao traduzir</li>
                  <li>• Considere variações regionais</li>
                  <li>• Consulte recursos de referência</li>
                  <li>• Mantenha a naturalidade da língua de destino</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
