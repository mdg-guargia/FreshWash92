import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/service-card"
import { AlertTriangle, Home, Users, Sparkles, KeyRound, Briefcase } from "lucide-react"

export const metadata = {
  title: "Nos Forfaits | FreshWash92 - Services de Nettoyage",
  description: "Découvrez nos forfaits de nettoyage : studio, famille, grand ménage de printemps, remise en état fin de bail et services pour professionnels.",
}

const packages = [
  {
    id: "studio",
    icon: Home,
    title: "Forfait Studio T1",
    subtitle: "(-30m²)",
    price: "75€",
    duration: "1h30 max",
    popular: false,
    features: [
      { label: "Sols", description: "Aspiration et lavage (serpillière)" },
      { label: "Surface", description: "Dépoussiérage des meubles accessibles, étagères et table" },
      { label: "Sanitaires", description: "Nettoyage complet (WC, douche/bac, lavabo, miroir)" },
      { label: "Cuisine", description: "Nettoyage extérieur des placards, plan de travail et évier" },
      { label: "Vitrage", description: "Uniquement les traces de doigts sur les poignées et miroirs" },
    ],
    exclusions: [
      "Le repassage",
      "Nettoyage des murs et plafonds",
      "Déplacement des meubles lourds",
      "Nettoyage après travaux (gravats, ciment)",
    ],
  },
  {
    id: "famille",
    icon: Users,
    title: "Forfait Famille",
    subtitle: "(T3-T4)",
    price: "145€",
    duration: "3h max",
    discount: "-10% sur votre première prestation",
    popular: true,
    features: [
      { label: "Inclus", description: "Tout le forfait Studio, plus :" },
      { label: "Sols", description: "Passage minutieux dans les recoins et sous les meubles légers" },
      { label: "Cuisine", description: "Nettoyage extérieur de la hotte et dégraissage de la plaque de cuisson" },
      { label: "Chambre", description: "Dépoussiérage des cadres de lit, tables de chevet et plinthes" },
      { label: "Poubelle", description: "Vidage du sac et désinfection du bac" },
    ],
    exclusions: [
      "Le repassage",
      "Nettoyage murs et plafonds",
      "Déplacement des meubles lourds",
      "Nettoyage après travaux (gravats, ciment)",
    ],
  },
  {
    id: "printemps",
    icon: Sparkles,
    title: "Grand Ménage de Printemps",
    subtitle: "",
    price: "290€",
    duration: "5/6h max",
    popular: false,
    features: [
      { label: "Inclus", description: "Tout le forfait Famille, plus :" },
      { label: "Plinthes et portes", description: "Nettoyage complet" },
      { label: "Vitrage", description: "Nettoyage intérieur/extérieur des fenêtres accessibles" },
      { label: "Radiateurs", description: "Dépoussiérage complet" },
      { label: "Interrupteurs et poignées", description: "Désinfection systématique" },
      { label: "Toiles d'araignée", description: "Retrait en hauteur" },
    ],
    exclusions: [],
  },
  {
    id: "fin-bail",
    icon: KeyRound,
    title: "Remise en État",
    subtitle: "(Fin de bail)",
    price: "À partir de 250€",
    duration: "Sur devis",
    popular: false,
    features: [
      { label: "Inclus", description: "Tout le Grand Ménage, plus :" },
      { label: "Intérieur placards", description: "Vidés et nettoyés" },
      { label: "Détartrage intensif", description: "Robinetterie, parois de douche" },
      { label: "Électroménager", description: "Nettoyage intérieur four, frigo, lave-vaisselle" },
      { label: "Rails fenêtres", description: "Aspiration et nettoyage des glissières" },
    ],
    exclusions: [
      "Le repassage",
      "Nettoyage murs et plafonds",
      "Déplacement des meubles lourds",
      "Nettoyage après travaux (gravats, ciment)",
    ],
  },
  {
    id: "pro",
    icon: Briefcase,
    title: "Service Professionnel",
    subtitle: "Petit bureau (-50m²)",
    price: "190€",
    duration: "45min/1h max",
    frequency: "1 passage/semaine",
    popular: false,
    features: [
      { label: "Poste de travail", description: "Dépoussiérage des bureaux (sans toucher aux dossiers confidentiels), écrans et claviers" },
      { label: "Sols", description: "Aspiration et lavage humide adaptés au type de sol" },
      { label: "Points de contact", description: "Désinfection des poignées de porte, interrupteurs et boutons d'ascenseur" },
      { label: "Sanitaires", description: "Nettoyage complet, détartrage lavabo et recharge papier/savon (fourni par le client ou facturé en plus)" },
      { label: "Poubelle", description: "Vidage, changement de sac et nettoyage du bac" },
    ],
    exclusions: [],
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
              Nos Forfaits
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              Des solutions adaptées à <span className="text-primary">vos besoins</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choisissez le forfait qui correspond à votre situation. Tous nos services incluent des produits écologiques et du personnel qualifié.
            </p>
          </div>

          <div id="particuliers" className="scroll-mt-28 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Nettoyage particuliers</h2>
            <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-8">
              {packages.filter((pkg) => pkg.id !== "pro").map((pkg) => (
                <ServiceCard key={pkg.id} package={pkg} />
              ))}
            </div>
          </div>

          <div id="pro" className="scroll-mt-28">
            <h2 className="text-2xl font-bold text-foreground mb-6">Nettoyage professionnel</h2>
            <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-8">
              {packages.filter((pkg) => pkg.id === "pro").map((pkg) => (
                <ServiceCard key={pkg.id} package={pkg} />
              ))}
            </div>
          </div>

          <div className="mt-16 bg-muted/50 rounded-2xl p-8 border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Bon à savoir</h3>
                <p className="text-muted-foreground">
                  Les tarifs indiqués sont donnés à titre indicatif. Un devis personnalisé vous sera proposé après évaluation de vos besoins. 
                  Le premier rendez-vous d&apos;évaluation est gratuit et sans engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
