"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Move } from "lucide-react"
import { heroBadges } from "@/lib/data"

// Dynamic import for WebGL - prevents SSR issues
const DynamicCubeScene = dynamic(
  () => import("@/components/three/ShaderBackground"),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-32 h-32 rounded-xl bg-primary/20 animate-pulse" />
      </div>
    )
  }
)

export function Hero() {
  const [isDragging, setIsDragging] = useState(false)

  return (
    <section 
      id="inicio" 
      className="scroll-mt-header min-h-screen flex items-center pt-16 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 -z-10" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              <Sparkles className="h-4 w-4" />
              <span>Disponível para projetos</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                Dev focado em{" "}
                <span className="text-primary bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                  IA, automação
                </span>{" "}
                e produtos web
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl">
                Transformo problemas em soluções que funcionam. Automatizo rotinas, 
                construo sistemas escaláveis e entrego resultados reais.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="group">
                <Link href="#servicos">
                  Ver Serviços
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#contato">
                  Entrar em Contato
                </Link>
              </Button>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 pt-4">
              {heroBadges.map((badge) => (
                <Badge 
                  key={badge} 
                  variant="secondary"
                  className="text-sm px-3 py-1 bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  {badge}
                </Badge>
              ))}
            </div>
          </div>

          {/* 3D Interactive Cube */}
          <div className="relative hidden lg:flex items-center justify-center h-[400px]">
            {/* Glow effect */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 rounded-full bg-primary/20 blur-[80px]" />
            </div>
            
            {/* WebGL Canvas with Interactive Cube */}
            <div className="w-full h-full relative z-10">
              <DynamicCubeScene isDragging={isDragging} setIsDragging={setIsDragging} />
            </div>

            {/* Interaction hint */}
            <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-muted-foreground transition-opacity duration-300 ${isDragging ? 'opacity-0' : 'opacity-100'}`}>
              <Move className="h-3 w-3" />
              <span>Arraste para girar</span>
            </div>

            {/* Floating particles */}
            <div className="absolute top-10 right-20 w-2 h-2 rounded-full bg-primary/60 animate-pulse pointer-events-none" />
            <div className="absolute bottom-20 left-10 w-3 h-3 rounded-full bg-primary/40 animate-pulse pointer-events-none" style={{ animationDelay: '0.5s' }} />
            <div className="absolute top-1/3 right-10 w-1.5 h-1.5 rounded-full bg-primary/50 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
