"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Bot, 
  Globe, 
  Plug, 
  BarChart3, 
  Brain,
  CheckCircle,
  Clock,
  ArrowRight
} from "lucide-react"
import { services } from "@/lib/data"

const serviceIcons = [Bot, Globe, Plug, BarChart3, Brain]

export function Services() {
  const [selectedService, setSelectedService] = useState(0)

  return (
    <section id="servicos" className="scroll-mt-header py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Serviços</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            O que eu entrego
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções técnicas para problemas reais. Do briefing à entrega, 
            com comunicação clara e prazo definido.
          </p>
        </div>

        {/* Services Grid - Mobile */}
        <div className="lg:hidden space-y-6">
          {services.map((service, index) => {
            const Icon = serviceIcons[index]
            return (
              <Card key={service.title} className="border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Ideal para:</p>
                    <p className="text-sm text-muted-foreground">{service.idealFor}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Entregáveis:</p>
                    <ul className="space-y-1">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Prazo típico: {service.timeline}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Services Tabs - Desktop */}
        <div className="hidden lg:block">
          <Tabs 
            value={String(selectedService)} 
            onValueChange={(v) => setSelectedService(Number(v))}
            className="w-full"
          >
            <TabsList className="w-full justify-start h-auto p-1 bg-muted/50 flex-wrap gap-1">
              {services.map((service, index) => {
                const Icon = serviceIcons[index]
                return (
                  <TabsTrigger 
                    key={index} 
                    value={String(index)}
                    className="flex items-center gap-2 data-[state=active]:bg-background"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden xl:inline">{service.title}</span>
                    <span className="xl:hidden">{service.title.split(" ")[0]}</span>
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {services.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
                <TabsContent key={index} value={String(index)} className="mt-8">
                  <Card className="border-border/50">
                    <CardContent className="p-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        {/* Left: Main Info */}
                        <div className="space-y-6">
                          <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <h3 className="text-2xl font-bold text-foreground">
                                {service.title}
                              </h3>
                            </div>
                          </div>

                          <p className="text-muted-foreground text-lg">
                            {service.description}
                          </p>

                          <div>
                            <p className="font-medium text-foreground mb-2">Ideal para:</p>
                            <p className="text-muted-foreground">{service.idealFor}</p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {service.stack.map((tech) => (
                              <Badge key={tech} variant="secondary">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Right: Details */}
                        <div className="space-y-6">
                          <div>
                            <p className="font-medium text-foreground mb-3">Entregáveis:</p>
                            <ul className="space-y-2">
                              {service.deliverables.map((item) => (
                                <li key={item} className="flex items-center gap-3 text-muted-foreground">
                                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                            <Clock className="h-5 w-5 text-primary" />
                            <div>
                              <p className="text-sm text-muted-foreground">Prazo típico</p>
                              <p className="font-medium text-foreground">{service.timeline}</p>
                            </div>
                          </div>

                          <div>
                            <p className="font-medium text-foreground mb-2">Como funciona:</p>
                            <p className="text-sm text-muted-foreground">{service.process}</p>
                          </div>

                          <Button className="w-full" asChild>
                            <a href="#contato">
                              Solicitar Orçamento
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              )
            })}
          </Tabs>
        </div>
      </div>
    </section>
  )
}
