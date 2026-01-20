import type React from "react"
import Link from "next/link"
import { Sparkles, ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 via-background to-background" />

      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-secondary-foreground text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Nettoyage professionnel
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Un nettoyage professionnel, rapide et <span className="text-primary">sans stress</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty">
              Bureaux, immeubles, commerces et particuliers – FreshWash92 s'occupe de tout.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full text-base font-medium hover:bg-primary/90 transition-all hover:scale-105"
              >
                Demander un devis
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card border border-border text-foreground rounded-full text-base font-medium hover:bg-muted transition-colors"
              >
                Nos services
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-4 p-8">
                    <CleaningIcon icon="spray" />
                    <CleaningIcon icon="bucket" />
                    <CleaningIcon icon="sparkle" />
                    <CleaningIcon icon="mop" />
                    <CleaningIcon icon="check" />
                    <CleaningIcon icon="leaf" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CleaningIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    spray: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <path d="M8 6h8M9 3h6v3H9V3zM7 6v2a2 2 0 002 2h6a2 2 0 002-2V6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 10v10a1 1 0 001 1h5a1 1 0 001-1V10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 8l2-2M4 4l2 2" strokeLinecap="round" />
      </svg>
    ),
    bucket: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <path d="M4 10h16v9a2 2 0 01-2 2H6a2 2 0 01-2-2v-9z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 10h20" strokeLinecap="round" />
      </svg>
    ),
    sparkle: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13" strokeLinecap="round" />
      </svg>
    ),
    mop: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <path
          d="M12 3v12M8 15h8M6 18v3M10 18v3M14 18v3M18 18v3M5 15h14v3H5v-3z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    leaf: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <path d="M12 21c-4-4-8-8-8-12a8 8 0 0116 0c0 4-4 8-8 12z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 21V9M8 13l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  }

  return (
    <div className="w-20 h-20 bg-secondary rounded-2xl flex items-center justify-center text-primary p-4 hover:scale-110 transition-transform">
      {icons[icon]}
    </div>
  )
}
