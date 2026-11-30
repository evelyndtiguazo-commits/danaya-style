import Image from 'next/image'
import { CtaLink } from './cta-link'
import { WHATSAPP_URL } from '@/lib/site'

const ZOOM = 'object-cover transition-transform duration-700 ease-out group-hover:scale-105'

export function Spotlight() {
  return (
    <section
      id="tienda"
      aria-labelledby="spotlight-title"
      className="scroll-mt-32 bg-gradient-to-b from-muted/90 to-secondary/30"
    >
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-[69px] md:py-[64px]">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              En el foco
            </p>
            <h2 id="spotlight-title" className="mt-3 font-serif text-[34px] leading-tight md:text-[44px]">
              Una pieza, muchas posibilidades.
            </h2>
          </div>
          <p className="inline-flex self-start rounded-full bg-card/85 px-3.5 py-1 text-xs font-medium uppercase tracking-wide text-accent md:self-auto">
            Selección Danaya
          </p>
        </div>

        <article className="mt-8 grid overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_14px_36px_-22px_rgba(122,74,58,0.28)] md:mt-[30px] md:grid-cols-[517fr_170fr_413fr]">
          <div className="group relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[375px]">
            <Image
              src="/images/jacket.png"
              alt="Chaqueta biker de efecto piel marrón con cierre diagonal"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className={ZOOM}
            />
          </div>
          <div className="grid grid-cols-2 gap-[3px] pt-[3px] md:grid-cols-1 md:grid-rows-2 md:pl-[3px] md:pt-0">
            <div className="group relative aspect-square overflow-hidden md:aspect-auto">
              <Image
                src="/images/jacket-collar.png"
                alt="Detalle de solapa y broche dorado de la chaqueta"
                fill
                sizes="(min-width: 768px) 15vw, 50vw"
                className={ZOOM}
              />
            </div>
            <div className="group relative aspect-square overflow-hidden md:aspect-auto">
              <Image
                src="/images/jacket-label.png"
                alt="Etiqueta bordada Danaya Style en el interior de la chaqueta"
                fill
                sizes="(min-width: 768px) 15vw, 50vw"
                className={ZOOM}
              />
            </div>
          </div>
          <div className="flex flex-col justify-center px-6 py-10 md:px-[34px] md:py-[44px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Ropa · Chaquetas
            </p>
            <h3 className="mt-5 font-serif text-[38px] leading-[1.1]">
              Chaqueta biker
              <br />
              marrón
            </h3>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              Diseño de solapas amplias, cierre diagonal, bolsillos con cremallera y broches en tono
              dorado. Un acabado de efecto piel para darle carácter a tu look.
            </p>
            <p className="mt-5 text-xs text-muted-foreground">Consulta tallas y disponibilidad.</p>
            <CtaLink href={WHATSAPP_URL} external size="sm" arrow className="mt-5 self-start">
              Consultar esta prenda
            </CtaLink>
          </div>
        </article>
      </div>
    </section>
  )
}
