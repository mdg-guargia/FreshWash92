import { Check, Clock, AlertTriangle, Tag } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import Link from "next/link"

interface Feature {
  label: string
  description: string
}

interface ServicePackage {
  id: string
  icon: LucideIcon
  title: string
  subtitle: string
  price: string
  duration: string
  discount?: string
  frequency?: string
  popular?: boolean
  features: Feature[]
  exclusions: string[]
}

export function ServiceCard({ package: pkg }: { package: ServicePackage }) {
  const Icon = pkg.icon

  return (
    <div
      className={`relative bg-card rounded-2xl border transition-all hover:shadow-lg ${
        pkg.popular ? "border-primary shadow-md" : "border-border hover:border-primary/20"
      }`}
    >
      {pkg.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-block px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
            Le plus populaire
          </span>
        </div>
      )}

      <div className="p-6 md:p-8">
        <div className="flex items-start gap-4 mb-6">
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
              pkg.popular ? "bg-primary/10" : "bg-secondary"
            }`}
          >
            <Icon className={`w-7 h-7 ${pkg.popular ? "text-primary" : "text-primary"}`} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">{pkg.title}</h3>
            {pkg.subtitle && <p className="text-muted-foreground text-sm">{pkg.subtitle}</p>}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl md:text-4xl font-bold text-foreground">{pkg.price}</span>
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {pkg.duration}
            </span>
            {pkg.frequency && (
              <span className="flex items-center gap-1.5">
                <Tag className="w-4 h-4" />
                {pkg.frequency}
              </span>
            )}
          </div>
          {pkg.discount && (
            <div className="mt-3 inline-block px-3 py-1 bg-accent/20 text-accent-foreground text-sm font-medium rounded-lg">
              {pkg.discount}
            </div>
          )}
        </div>

        <div className="space-y-3 mb-6">
          {pkg.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-medium text-foreground">{feature.label} : </span>
                <span className="text-muted-foreground">{feature.description}</span>
              </div>
            </div>
          ))}
        </div>

        {pkg.exclusions.length > 0 && (
          <div className="pt-4 border-t border-border">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium text-muted-foreground">Non inclus :</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              {pkg.exclusions.map((exclusion, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                  {exclusion}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          href="/#contact"
          className={`mt-6 w-full inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium transition-colors ${
            pkg.popular
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          Demander un devis
        </Link>
      </div>
    </div>
  )
}
