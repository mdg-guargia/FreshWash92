import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Marie Dupont",
    company: "Cabinet d'avocats, La Défense",
    review: "Une équipe réactive et professionnelle. Nos bureaux n'ont jamais été aussi propres !",
  },
  {
    name: "Pierre Martin",
    company: "Syndic de copropriété, Nanterre",
    review: "Excellent rapport qualité-prix. Les résidents sont ravis du nettoyage des parties communes.",
  },
  {
    name: "Sophie Bernard",
    company: "Particulier, Courbevoie",
    review: "Service impeccable et ponctuel. Je recommande FreshWash92 les yeux fermés.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Ils nous font confiance</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez ce que nos clients disent de nos services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-lg transition-shadow"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              <p className="text-foreground mb-6">"{testimonial.review}"</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
