import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Rocket, Zap } from "lucide-react"
import { workingOn } from "@/lib/data"

export function WorkingOn() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-primary/10">
            <Rocket className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Agora estou trabalhando em...
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {workingOn.map((project, index) => (
            <Card 
              key={index}
              className="border-border/50 hover:border-primary/30 transition-colors relative overflow-hidden"
            >
              <CardContent className="p-5 flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </CardContent>
              {/* Progress indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary/20">
                <div 
                  className="h-full bg-primary animate-pulse" 
                  style={{ width: index === 0 ? "70%" : "45%" }}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
