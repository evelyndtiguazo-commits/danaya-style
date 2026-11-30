import { CtaLink } from './cta-link'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="scroll-mt-32">
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:h-[480px] md:aspect-[16/9] md:h-auto md:max-h-[720px]">
        {/* Título accesible para lectores de pantalla y SEO */}
        <h1 id="hero-title" className="sr-only">
          Danaya Style · Moda femenina en tendencia
        </h1>

        {/* Video en banner principal centrado */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source
            src="/Minimalist_Fashion_Boutique_Danaya_Style_Elegant_Lookbook_Film_RQWBsVSs.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="border-b border-border/50 bg-gradient-to-b from-secondary via-secondary/90 to-[#fdf4f6]">
        <div className="animate-soft-in mx-auto flex max-w-[1240px] flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-[69px] md:py-[50px]">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Moda femenina · Danaya Style
            </p>
            <p className="mt-3 font-serif text-6xl leading-none md:text-[72px]">Tu estilo hoy.</p>
          </div>
          <div className="md:w-[370px]">
            <p className="text-base leading-relaxed text-muted-foreground">
              Luce en tendencia. Moda y elegancia.
              <br />
              Pide sin salir de casa.
            </p>
            <CtaLink href="#tienda" arrow className="mt-4">
              Comprar
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
