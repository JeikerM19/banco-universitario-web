import ContactHero from './components/ContactHero'

/**
 * Vista institucional de Contacto (/contacto).
 * 100% estática (RNF-06) y fiel a 4_Contacto_Desktop 1 (1281:3371).
 */
export default function ContactPage() {
  return (
    <div className="overflow-x-hidden bg-brand-background">
      <ContactHero />
    </div>
  )
}
