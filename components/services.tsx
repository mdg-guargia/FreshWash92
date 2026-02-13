import { Home, Briefcase, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Home,
    title: "Nettoyage particuliers",
    description:
      "Appartements, maisons, remise en état fin de bail ou grand ménage de printemps. Des formules adaptées du studio au T4 et plus.",
    href: "/services#particuliers",
    tags: ["Studio T1", "Famille T3-T4", "Grand Ménage", "Fin de bail"],
  },
  {
    icon: Briefcase,
    title: "Nettoyage professionnel",
    description:
      "Bureaux, commerces et espaces de travail entretenus régulièrement. Un environnement propre pour une productivité optimale.",
    href: "/services#pro",
    tags: ["Bureaux", "Commerces", "Hebdomadaire"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Nos services</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Des solutions de nettoyage adaptées à tous vos besoins professionnels et personnels.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group bg-card rounded-2xl p-8 shadow-sm border border-border hover:shadow-xl hover:border-primary/30 transition-all hover:-translate-y-1.5 flex flex-col"
            >
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                Voir les forfaits
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
