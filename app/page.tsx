import { Header } from "@/components/soul-tailors/header"
import { Hero } from "@/components/soul-tailors/hero"
import { CeremonyProcess } from "@/components/soul-tailors/ceremony-process"
import { Philosophy } from "@/components/soul-tailors/philosophy"
import { PassportArtifact } from "@/components/soul-tailors/passport-artifact"
import { RegistrationForm } from "@/components/soul-tailors/registration-form"
import { LegacyArchive } from "@/components/soul-tailors/legacy-archive"
import { LegacyCredits } from "@/components/soul-tailors/legacy-credits"
import { Testimonials } from "@/components/soul-tailors/testimonials"
import { FinalCTA } from "@/components/soul-tailors/final-cta"
import { Footer } from "@/components/soul-tailors/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Archival paper texture overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.025] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      <Header />
      <Hero />
      <CeremonyProcess />
      <Philosophy />
      <PassportArtifact />
      <RegistrationForm />
      <LegacyArchive />
      <LegacyCredits />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  )
}
