import Image from 'next/image'
import { NAV_LINKS } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-secondary">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-6 px-5 py-14 text-center md:flex-row md:justify-between md:px-[69px] md:py-[60px] md:text-left">
        <div className="flex items-center gap-3.5">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-md border border-border/40 shadow-xs md:size-14">
            <Image
              src="/images/logo-400.png"
              alt="Logo Danaya Style"
              width={56}
              height={56}
              unoptimized
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col text-left">
            <p className="text-sm font-medium tracking-wide">DANAYA STYLE</p>
            <p className="text-xs text-muted-foreground">Moda femenina · Expresa tu propio estilo</p>
          </div>
        </div>
        <nav aria-label="Pie de página">
          <ul className="flex items-center text-xs text-muted-foreground">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="mx-1.5">
                    /
                  </span>
                )}
                <a href={link.href} className="transition-colors hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
