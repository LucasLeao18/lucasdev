"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Mail, 
  Linkedin, 
  Github, 
  MessageCircle, 
  Send,
  CheckCircle,
  Rocket
} from "lucide-react"
import { siteConfig } from "@/lib/data"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório"
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email é obrigatório"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email inválido"
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Mensagem é obrigatória"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Mensagem muito curta"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    
    // Construct mailto link
    const subject = encodeURIComponent(`Contato via Portfolio - ${formData.name}`)
    const body = encodeURIComponent(
      `Nome: ${formData.name}\nEmail: ${formData.email}\n\nMensagem:\n${formData.message}`
    )
    const mailtoLink = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    
    // Open email client
    window.location.href = mailtoLink
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset after animation
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", message: "" })
    }, 3000)
  }

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Lucas Leão",
      href: siteConfig.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "LucasLeao18",
      href: siteConfig.github,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Falar agora",
      href: siteConfig.whatsapp,
    },
  ]

  return (
    <section id="contato" className="scroll-mt-header py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Contato</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Vamos tirar sua ideia do papel
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tem um projeto em mente? Precisa de automação ou um site? 
            Me conta o que você precisa e vamos conversar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-border/50">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <Rocket className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">
                  Enviar mensagem
                </h3>
              </div>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">
                    Mensagem preparada!
                  </h4>
                  <p className="text-muted-foreground">
                    Seu cliente de email será aberto com a mensagem.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome</Label>
                    <Input
                      id="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={errors.name ? "border-destructive" : ""}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      placeholder="Descreva seu projeto ou ideia..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={errors.message ? "border-destructive" : ""}
                    />
                    {errors.message && (
                      <p className="text-sm text-destructive">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    <Send className="h-4 w-4 mr-2" />
                    {isSubmitting ? "Preparando..." : "Enviar mensagem"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Ao enviar, seu cliente de email será aberto com a mensagem preenchida.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground">
              Outros canais
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {contactLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group"
                  >
                    <Card className="border-border/50 hover:border-primary/50 transition-colors h-full">
                      <CardContent className="p-5 flex items-center gap-4">
                        <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{link.label}</p>
                          <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {link.value}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                )
              })}
            </div>

            {/* Quick WhatsApp CTA */}
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">
                      Quer resposta rápida?
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Me chama no WhatsApp que respondo em algumas horas.
                    </p>
                  </div>
                </div>
                <Button className="w-full mt-4" asChild>
                  <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chamar no WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
