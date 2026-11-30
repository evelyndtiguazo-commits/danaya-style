'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, Menu, X } from 'lucide-react'
import { CtaLink } from './cta-link'
import { CATALOG_CATEGORIES, NAV_LINKS, PHONE, WHATSAPP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [catalogOpen, setCatalogOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-secondary py-2 text-center text-[11px] text-foreground sm:text-xs">
        Ofrecemos todo en tendencia y moda
        <span aria-hidden="true" className="mx-2">
          {'·'}
        </span>
        <a href={`tel:${PHONE}`} className="hover:underline">
          {PHONE}
        </a>
      </div>

      <div className="border-b border-border/60 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 md:h-[104px] md:px-14">
          <a href="#inicio" className="group flex items-center gap-3.5" aria-label="Danaya Style, inicio">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-md border border-border/40 shadow-xs md:size-[76px]">
              <Image
                src="/images/logo-400.png"
                alt="Logo Danaya Style"
                width={76}
                height={76}
                priority
                unoptimized
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="flex flex-col">
              <span className="text-[15px] font-medium tracking-wide md:text-base">
                DANAYA STYLE
              </span>
              <span className="text-xs text-muted-foreground">Expresa tu propio estilo</span>
            </span>
          </a>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-8">
              {NAV_LINKS.map((link) => {
                if (link.href === '#catalogo') {
                  return (
                    <li
                      key={link.href}
                      className="relative"
                      onMouseEnter={() => setCatalogOpen(true)}
                      onMouseLeave={() => setCatalogOpen(false)}
                    >
                      <div className="flex items-center gap-1">
                        <a
                          href={link.href}
                          className="relative text-sm transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:text-accent hover:after:w-full"
                        >
                          {link.label}
                        </a>
                        <button
                          type="button"
                          aria-expanded={catalogOpen}
                          aria-label="Desplegar categorías del catálogo"
                          onClick={() => setCatalogOpen((prev) => !prev)}
                          className="cursor-pointer rounded-[2px] p-0.5 text-muted-foreground transition-colors hover:text-accent"
                        >
                          <ChevronDown
                            className={cn(
                              'size-3.5 transition-transform duration-200',
                              catalogOpen && 'rotate-180',
                            )}
                          />
                        </button>
                      </div>

                      {catalogOpen && (
                        <div className="absolute left-0 top-full pt-3">
                          <ul
                            aria-label="Categorías"
                            className="w-56 border border-border bg-card p-2 shadow-lg"
                          >
                            {CATALOG_CATEGORIES.map((category) => (
                              <li key={category.id}>
                                <a
                                  href={category.href}
                                  onClick={() => setCatalogOpen(false)}
                                  className="block rounded-[2px] px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary/60 hover:text-accent"
                                >
                                  {category.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  )
                }

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="relative text-sm transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:text-accent hover:after:w-full"
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <CtaLink href={WHATSAPP_URL} external className="hidden md:inline-flex">
            Consultar por WhatsApp
          </CtaLink>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[3px] transition-colors hover:bg-secondary md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Móvil"
            className="border-t border-border/60 px-5 pb-6 md:hidden"
          >
            <ul className="flex flex-col py-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="border-b border-border/60">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-base transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>

                  {link.href === '#catalogo' && (
                    <ul
                      aria-label="Categorías del catálogo"
                      className="mb-3 grid grid-cols-2 gap-2 pl-2"
                    >
                      {CATALOG_CATEGORIES.map((category) => (
                        <li key={category.id}>
                          <a
                            href={category.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-[3px] border border-border/80 bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                          >
                            {category.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <CtaLink href={WHATSAPP_URL} external className="mt-4 w-full">
              Consultar por WhatsApp
            </CtaLink>
          </nav>
        )}
      </div>
    </header>
  )
}
