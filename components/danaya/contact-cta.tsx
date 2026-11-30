import { CtaLink } from './cta-link'
import { PHONE, WHATSAPP_URL } from '@/lib/site'

export function ContactCta() {
  return (
    <section id="contacto" aria-labelledby="contact-title" className="scroll-mt-32 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 py-16 md:flex-row md:items-start md:justify-between md:px-[69px] md:py-[64px]">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-secondary/80">
            Expresa tu propio estilo
          </p>
          <h2 id="contact-title" className="mt-5 font-serif text-[40px] leading-[1.15] md:text-[54px]">
            Ese look que imaginas
            <br />
            empieza contigo.
          </h2>
          <p className="mt-5 text-[15px] text-primary-foreground/80">
            Descubre tu próxima prenda favorita. Nosotros te acompañamos.
          </p>
        </div>
        <div className="md:mt-[18px] md:w-[260px]">
          <CtaLink href={WHATSAPP_URL} external variant="light" arrow className="h-[54px] w-full">
            Consultar por WhatsApp
          </CtaLink>
          <a
            href={`tel:${PHONE}`}
            className="mt-5 block text-2xl tracking-wide transition-colors hover:text-secondary"
          >
            {PHONE}
          </a>
          <p className="mt-4 text-xs text-primary-foreground/80">Cuéntanos qué prenda te gusta.</p>
        </div>
      </div>
    </section>
  )
}
