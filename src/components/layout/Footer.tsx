import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { siteConfig } from "@/lib/data"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="#inicio" className="text-xl font-bold text-foreground">
              {siteConfig.name}
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Desenvolvedor focado em IA, automação e produtos web. 
              Transformando ideias em soluções que funcionam.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="#servicos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Serviços
              </Link>
              <Link href="#experiencia" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Experiência
              </Link>
              <Link href="#sobre" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Sobre
              </Link>
              <Link href="#contato" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Conecte-se</h3>
            <div className="flex items-center gap-4">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} Lucas Leão. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido com Next.js, React Three Fiber & WebGL
          </p>
        </div>
      </div>
    </footer>
  )
}
