import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Briefcase, GraduationCap, Users, CheckCircle } from "lucide-react"
import { experiences, education } from "@/lib/data"

export function Experience() {
  return (
    <section id="experiencia" className="scroll-mt-header py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Trajetória</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Experiência e Formação
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Minha jornada como desenvolvedor, combinando experiência prática com formação acadêmica sólida.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

          <div className="space-y-12">
            {/* Experiences */}
            {experiences.map((exp, index) => (
              <div 
                key={exp.title + exp.company} 
                className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background md:-translate-x-1.5 translate-y-6" />
                
                {/* Date - Desktop */}
                <div className={`hidden md:flex w-1/2 items-start justify-${index % 2 === 0 ? "end" : "start"} pt-4`}>
                  <span className={`text-sm font-medium text-muted-foreground ${index % 2 === 0 ? "pr-8" : "pl-8"}`}>
                    {exp.period}
                  </span>
                </div>

                {/* Content */}
                <div className="pl-12 md:pl-0 md:w-1/2">
                  <Card className="border-border/50 hover:border-primary/30 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                          {exp.type === "Estágio" ? (
                            <Briefcase className="h-5 w-5 text-primary" />
                          ) : (
                            <Users className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">
                            {exp.title}
                          </h3>
                          <p className="text-primary font-medium">{exp.company}</p>
                          <p className="text-sm text-muted-foreground md:hidden">
                            {exp.period}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium text-foreground mb-2">Responsabilidades:</p>
                          <ul className="space-y-1.5">
                            {exp.responsibilities.map((resp) => (
                              <li key={resp} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {exp.results && (
                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">Resultados:</p>
                            <ul className="space-y-1.5">
                              {exp.results.map((result) => (
                                <li key={result} className="flex items-start gap-2 text-sm text-muted-foreground">
                                  <span className="text-primary">→</span>
                                  <span>{result}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {exp.stack.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}

            {/* Education */}
            {education.map((edu, index) => (
              <div 
                key={edu.title} 
                className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                  (experiences.length + index) % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background md:-translate-x-1.5 translate-y-6" />
                
                {/* Date - Desktop */}
                <div className={`hidden md:flex w-1/2 items-start justify-${(experiences.length + index) % 2 === 0 ? "end" : "start"} pt-4`}>
                  <span className={`text-sm font-medium text-muted-foreground ${(experiences.length + index) % 2 === 0 ? "pr-8" : "pl-8"}`}>
                    {edu.period}
                  </span>
                </div>

                {/* Content */}
                <div className="pl-12 md:pl-0 md:w-1/2">
                  <Card className="border-border/50 hover:border-primary/30 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                          <GraduationCap className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">
                            {edu.title}
                          </h3>
                          <p className="text-primary font-medium">{edu.institution}</p>
                          <p className="text-sm text-muted-foreground md:hidden mb-2">
                            {edu.period}
                          </p>
                          <p className="text-sm text-muted-foreground mt-2">
                            {edu.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
