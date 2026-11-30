const STEPS = [
  {
    title: 'Encuentra tu estilo',
    text: 'Explora nuestra selección de moda femenina y elige lo que más va contigo.',
  },
  {
    title: 'Escríbenos por WhatsApp',
    text: 'Consulta tallas y disponibilidad. Te ayudamos a elegir tu prenda ideal.',
  },
  {
    title: 'Coordina tu entrega',
    text: 'Confirma los detalles de tu pedido y coordina la entrega con nuestro equipo.',
  },
]

export function Steps() {
  return (
    <section aria-labelledby="steps-title">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-[69px] md:py-[72px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
          Así de sencillo
        </p>
        <h2 id="steps-title" className="mt-6 font-serif text-[34px] leading-tight md:mt-[30px] md:text-[44px]">
          Tu próximo look, en tres pasos.
        </h2>

        <ol className="mt-10 grid gap-6 md:mt-[46px] md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="group rounded-2xl border border-border/80 bg-card p-6 shadow-[0_8px_24px_-18px_rgba(122,74,58,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-pink/60 hover:shadow-[0_14px_30px_-18px_rgba(122,74,58,0.25)] md:p-7"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-secondary/75 font-serif text-[26px] leading-none text-accent transition-transform duration-300 [font-variant-numeric:oldstyle-nums] group-hover:scale-105">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 text-lg font-medium transition-colors group-hover:text-accent">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
