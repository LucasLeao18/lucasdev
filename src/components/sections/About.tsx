import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Target, TrendingUp, User } from "lucide-react"
import { aboutText } from "@/lib/data"

const valueIcons = [Lightbulb, Target, TrendingUp]

export function About() {
  return (
    <section id="sobre" className="scroll-mt-header py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Sobre</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Quem é Lucas Leão
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {aboutText.intro}
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {aboutText.approach}
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              O que me guia
            </h3>
            {aboutText.values.map((value, index) => {
              const Icon = valueIcons[index]
              return (
                <Card key={value.title} className="border-border/50 hover:border-primary/30 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {value.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
