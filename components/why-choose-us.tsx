import { Users, Leaf, Zap, FileCheck } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Équipe jeune et dynamique",
    description: "Une équipe motivée et professionnelle à votre service.",
  },
  {
    icon: Leaf,
    title: "Produits éco-responsables",
    description: "Des produits respectueux de l'environnement et de votre santé.",
  },
  {
    icon: Zap,
    title: "Intervention rapide",
    description: "Disponibilité et réactivité pour répondre à vos urgences.",
  },
  {
    icon: FileCheck,
    title: "Devis clair et gratuit",
    description: "Transparence totale sur nos tarifs, sans surprise.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Pourquoi nous choisir ?</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            FreshWash92, c'est la garantie d'un service de qualité, humain et responsable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-6 rounded-2xl bg-gradient-to-b from-secondary/50 to-transparent hover:from-secondary transition-all"
            >
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all">
                <feature.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
