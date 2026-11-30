const FEATURES = [
  {
    title: 'Variedad y tendencia',
    text: 'Prendas a la moda para encontrar ese look que va contigo.',
  },
  {
    title: 'Atención personalizada',
    text: 'Te acompañamos a elegir las prendas que mejor se adaptan a ti.',
  },
  {
    title: 'Entregas rápidas',
    text: 'Disfruta sin largas esperas de nuestros productos disponibles.',
  },
  {
    title: 'Compra fácil',
    text: 'Renueva tu guardarropa de forma sencilla, desde casa.',
  },
]

export function Features() {
  return (
    <section id="nosotros" aria-labelledby="features-title" className="scroll-mt-32">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-[69px] md:py-[76px]">
        <div className="grid gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Hecho para tu día a día
            </p>
            <h2
              id="features-title"
              className="mt-4 font-serif text-[38px] leading-[1.15] md:text-[44px]"
            >
              La moda cambia.
              <br />
              Tu esencia se queda.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:pl-[36px] md:pt-[22px] md:text-[17px]">
            En Danaya Style, tu personalidad se refleja en lo que vistes. Descubre moda femenina en
            tendencia que combina estilo y comodidad, sin moverte de casa.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-[46px] lg:grid-cols-4 lg:gap-7">
          {FEATURES.map((f, i) => (
            <li
              key={f.title}
              className="group rounded-2xl border border-border/80 bg-card/85 p-6 shadow-[0_8px_24px_-18px_rgba(122,74,58,0.2)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-pink/60 hover:bg-card hover:shadow-[0_14px_30px_-18px_rgba(122,74,58,0.28)]"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-secondary/80 text-xs font-medium text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-[17px] font-medium transition-colors group-hover:text-accent">
                {f.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
