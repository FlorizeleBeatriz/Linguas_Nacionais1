import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { HeroCarousel } from "@/components/hero-carousel"
import { BookOpen, Users, Globe, TrendingUp } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />

      <main>
        <section className="relative min-h-[600px] md:min-h-[700px] flex items-center">
          <HeroCarousel />
          <div className="container relative z-10 py-20 md:py-32">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-lg">
                Preservando e Promovendo as Línguas Nacionais de Moçambique
              </h1>
              <p className="mt-6 text-lg text-white/90 text-balance md:text-xl drop-shadow-md">
                O Instituto de Línguas Nacionais dedica-se à documentação, preservação e promoção das línguas nacionais
                moçambicanas através de recursos educacionais e projetos de investigação.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button asChild size="lg" className="shadow-lg">
                  <Link href="/linguas">Explorar Línguas</Link>
                </Button>
                <Button asChild variant="secondary" size="lg" className="shadow-lg">
                  <Link href="/recursos">Ver Recursos</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y bg-muted/30 py-12">
          <div className="container">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">40+</div>
                <div className="mt-2 text-sm md:text-base text-muted-foreground">Línguas Documentadas</div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">15M+</div>
                <div className="mt-2 text-sm md:text-base text-muted-foreground">Falantes</div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">200+</div>
                <div className="mt-2 text-sm md:text-base text-muted-foreground">Recursos Educacionais</div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
                <div className="mt-2 text-sm md:text-base text-muted-foreground">Projetos Ativos</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-16 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Recursos e Funcionalidades
            </h2>
            <p className="mt-4 text-muted-foreground text-balance">
              Explore nossa plataforma completa para línguas nacionais
            </p>
          </div>

          <div className="mt-12 md:mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="transition-shadow hover:shadow-lg">
              <CardHeader>
                <Globe className="h-10 w-10 text-primary" />
                <CardTitle className="mt-4">Catálogo de Línguas</CardTitle>
                <CardDescription>
                  Explore informações detalhadas sobre as línguas nacionais de Moçambique
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-shadow hover:shadow-lg">
              <CardHeader>
                <Users className="h-10 w-10 text-primary" />
                <CardTitle className="mt-4">Comunidades</CardTitle>
                <CardDescription>Conheça as comunidades linguísticas e suas características culturais</CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-shadow hover:shadow-lg">
              <CardHeader>
                <BookOpen className="h-10 w-10 text-primary" />
                <CardTitle className="mt-4">Recursos Educacionais</CardTitle>
                <CardDescription>Acesse gramáticas, dicionários e materiais de aprendizagem</CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-shadow hover:shadow-lg">
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-primary" />
                <CardTitle className="mt-4">Projetos de Investigação</CardTitle>
                <CardDescription>Acompanhe projetos de preservação e documentação linguística</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t bg-muted/30 py-16 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight sm:text-4xl text-balance">
                Junte-se à Nossa Comunidade
              </h2>
              <p className="mt-4 text-muted-foreground text-balance">
                Contribua para a preservação das línguas nacionais de Moçambique
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button asChild size="lg">
                  <Link href="/registro">Criar Conta</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/login">Já tenho conta</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Instituto de Línguas Nacionais. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
