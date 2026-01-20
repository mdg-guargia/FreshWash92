import { MapPin } from "lucide-react"

const cities = [
  "Nanterre",
  "Courbevoie",
  "Puteaux",
  "La Défense",
  "Suresnes",
  "Rueil-Malmaison",
  "Boulogne-Billancourt",
  "Levallois-Perret",
  "Neuilly-sur-Seine",
  "Colombes",
  "Asnières-sur-Seine",
  "Clichy",
]

export function Zones() {
  return (
    <section id="zones" className="py-20 md:py-32 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-secondary-foreground text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            Zones d'intervention
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Nous intervenons près de chez vous</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Nous intervenons dans les Hauts-de-Seine (92) et en Île-de-France.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {cities.map((city, index) => (
            <span
              key={index}
              className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:border-primary/50 hover:bg-secondary transition-colors"
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
