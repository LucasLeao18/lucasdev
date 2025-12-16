import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { Services } from "@/components/sections/Services"
import { Experience } from "@/components/sections/Experience"
import { Certifications } from "@/components/sections/Certifications"
import { About } from "@/components/sections/About"
import { Testimonials } from "@/components/sections/Testimonials"
import { WorkingOn } from "@/components/sections/WorkingOn"
import { Stats } from "@/components/sections/Stats"
import { FAQ } from "@/components/sections/FAQ"
import { Contact } from "@/components/sections/Contact"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Experience />
        <Certifications />
        <Testimonials />
        <About />
        <WorkingOn />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
