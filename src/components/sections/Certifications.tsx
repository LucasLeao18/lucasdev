import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award, Code, Globe, Database, Wrench } from "lucide-react"
import { certifications, skills } from "@/lib/data"

const skillCategories = [
  { key: "languages", label: "Linguagens", icon: Code, data: skills.languages },
  { key: "web", label: "Web", icon: Globe, data: skills.web },
  { key: "dataAI", label: "Dados/IA", icon: Database, data: skills.dataAI },
  { key: "tools", label: "Ferramentas", icon: Wrench, data: skills.tools },
]

function getLevelColor(level: string) {
  switch (level) {
    case "Avançado":
      return "bg-primary text-primary-foreground"
    case "Intermediário":
      return "bg-secondary text-secondary-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function Certifications() {
  return (
    <section id="certificacoes" className="scroll-mt-header py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Skills</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Certificações e Habilidades
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conhecimento técnico validado por certificações e prática constante em projetos reais.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Certificações
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <Card key={cert.title} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                      <Award className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-medium text-foreground text-sm leading-tight mb-1">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer} • {cert.year}
                      </p>
                      <Badge variant="secondary" className="mt-2 text-xs">
                        {cert.category}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Code className="h-5 w-5 text-primary" />
            Habilidades Técnicas
          </h3>

          <Tabs defaultValue="languages" className="w-full">
            <TabsList className="w-full justify-start h-auto p-1 bg-muted/50 flex-wrap gap-1 mb-6">
              {skillCategories.map((category) => {
                const Icon = category.icon
                return (
                  <TabsTrigger 
                    key={category.key} 
                    value={category.key}
                    className="flex items-center gap-2 data-[state=active]:bg-background"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{category.label}</span>
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {skillCategories.map((category) => (
              <TabsContent key={category.key} value={category.key}>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.data.map((skill) => (
                    <Card key={skill.name} className="border-border/50">
                      <CardContent className="p-4 flex items-center justify-between">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <Badge className={getLevelColor(skill.level)}>
                          {skill.level}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  )
}
