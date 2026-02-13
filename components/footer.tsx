import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-1 mb-4">
              <Image
                src="/logo.png"
                alt="FreshWash - Propre, net, sans stress"
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <span className="font-bold text-xl text-background">
                Fresh<span className="text-primary">Wash</span>
              </span>
            </Link>
            <p className="text-background/70 text-sm">
              Service de nettoyage professionnel pour entreprises et particuliers dans les Hauts-de-Seine et en
              Île-de-France.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-background mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-background/70 text-sm">
                <Mail className="w-4 h-4" />
                contact@freshwash92.fr
              </li>
              <li className="flex items-center gap-3 text-background/70 text-sm">
                <Phone className="w-4 h-4" />
                01 23 45 67 89
              </li>
              <li className="flex items-center gap-3 text-background/70 text-sm">
                <MapPin className="w-4 h-4" />
                Hauts-de-Seine (92)
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-background mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#services" className="text-background/70 hover:text-background text-sm transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-background/70 hover:text-background text-sm transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="#zones" className="text-background/70 hover:text-background text-sm transition-colors">
                  Zones d'intervention
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-background/70 hover:text-background text-sm transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 text-center">
          <p className="text-background/50 text-sm">© {new Date().getFullYear()} FreshWash92. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
