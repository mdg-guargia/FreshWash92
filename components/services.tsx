import { Building2, Home, HardHat, Store, Users } from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Nettoyage de bureaux",
    description: "Espaces de travail impeccables pour une productivité optimale.",
  },
  {
    icon: Home,
    title: "Nettoyage d'immeubles",
    description: "Parties communes et espaces partagés toujours propres.",
  },
  {
    icon: HardHat,
    title: "Nettoyage fin de chantier",
    description: "Remise en état après travaux pour une livraison parfaite.",
  },
  {
    icon: Store,
    title: "Entretien commerces",
    description: "Boutiques et locaux commerciaux accueillants pour vos clients.",
  },
  {
    icon: Users,
    title: "Nettoyage particuliers",
    description: "Service à domicile pour un intérieur toujours frais.",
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-lg hover:border-primary/20 transition-all hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
