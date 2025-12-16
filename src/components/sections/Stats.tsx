import { Card, CardContent } from "@/components/ui/card"
import { stats } from "@/lib/data"

export function Stats() {
  return (
    <section className="py-16 bg-primary/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <Card 
              key={index}
              className="border-border/50 bg-background/80 backdrop-blur-sm text-center"
            >
              <CardContent className="p-6">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
