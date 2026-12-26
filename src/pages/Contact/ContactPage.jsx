import CommunityAndSecuritySection from './components/CommunityAndSecuritySection'
import ContactChannels from './components/ContactChannels'
import ContactForm from './components/ContactForm'
import ContactHero from './components/ContactHero'

/**
 * Vista institucional de Contacto (/contacto).
 * 100% estática (RNF-06) y fiel a 4_Contacto_Desktop 1 (1281:3371).
 */
export default function ContactPage() {
  return (
    <div className="overflow-x-hidden bg-brand-background">
      <ContactHero />

      <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 md:px-8 lg:px-12 lg:pt-9">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <ContactChannels />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>

      <CommunityAndSecuritySection />
    </div>
  )
}
