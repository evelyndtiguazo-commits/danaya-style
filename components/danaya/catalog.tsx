'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import { CtaLink } from './cta-link'
import { CATALOG_PRODUCTS, type ProductItem } from '@/lib/products'
import { buildWhatsAppUrl, CATALOG_CATEGORIES } from '@/lib/site'
import { cn } from '@/lib/utils'

function ProductCard({ product }: { product: ProductItem }) {
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.colors?.[0]?.name ?? null,
  )
  const hasMultipleSizes = product.sizes.length > 1
  const [selectedSize, setSelectedSize] = useState<string | null>(
    hasMultipleSizes ? product.sizes[0] : null,
  )

  const isNumericPrice = product.price.startsWith('$')
  const colorFragment = selectedColor ? ` en color ${selectedColor}` : ''
  const sizeValue = hasMultipleSizes
    ? selectedSize
    : product.sizes.length === 1 && product.sizes[0] !== 'Consultar tallas'
      ? product.sizes[0]
      : null
  const sizeFragment = sizeValue ? `, talla ${sizeValue}` : ''
  const priceFragment = isNumericPrice ? ` (${product.price})` : ''

  const whatsappHref = buildWhatsAppUrl(
    `Hola, me interesa "${product.name}"${colorFragment}${sizeFragment}${priceFragment}. ¿Está disponible?`,
  )

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_10px_28px_-20px_rgba(122,74,58,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-pink/70 hover:shadow-[0_18px_38px_-20px_rgba(122,74,58,0.32)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border/50 bg-white">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
          style={
            product.imageFit === 'contain'
              ? undefined
              : { objectPosition: product.imagePosition ?? '50% 55%' }
          }
          className={cn(
            'transition-transform duration-500 ease-out group-hover:scale-[1.04]',
            product.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover',
          )}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            {product.categoryLabel}
          </p>
          {isNumericPrice ? (
            <span className="shrink-0 font-serif text-[26px] leading-none text-foreground [font-variant-numeric:lining-nums]">
              {product.price}
            </span>
          ) : (
            <span className="shrink-0 rounded-full bg-secondary/75 px-3 py-1 text-[11px] font-medium text-foreground">
              {product.price}
            </span>
          )}
        </div>

        <h4 className="mt-3 font-serif text-[26px] leading-[1.15] text-foreground transition-colors duration-300 group-hover:text-accent">
          {product.name}
        </h4>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-5 space-y-2.5 border-t border-border/60 pt-4">
          {product.colors && product.colors.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Colores:
              </span>
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Colores disponibles"
              >
                {product.colors.map((color) => {
                  const isSelected = selectedColor === color.name
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-pressed={isSelected}
                      title={color.name}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs transition-all duration-200',
                        isSelected
                          ? 'border-accent bg-secondary/80 font-medium text-foreground shadow-xs'
                          : 'border-border bg-background text-muted-foreground hover:border-brand-pink hover:text-foreground',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full border border-foreground/20"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Tallas:
            </span>
            {hasMultipleSizes ? (
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Tallas disponibles"
              >
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={cn(
                        'cursor-pointer rounded-full border px-3 py-0.5 text-xs transition-all duration-200',
                        isSelected
                          ? 'border-accent bg-secondary/80 font-medium text-foreground shadow-xs'
                          : 'border-border bg-background text-muted-foreground hover:border-brand-pink hover:text-foreground',
                      )}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            ) : (
              product.sizes.map((size) => (
                <span
                  key={size}
                  className="rounded-full bg-secondary/75 px-3 py-0.5 text-xs font-medium text-foreground"
                >
                  {size}
                </span>
              ))
            )}
          </div>
        </div>

        <CtaLink href={whatsappHref} external size="sm" arrow className="mt-5 w-full">
          Comprar por WhatsApp
        </CtaLink>
      </div>
    </li>
  )
}

export function Catalog() {
  return (
    <section
      id="catalogo"
      aria-labelledby="catalog-title"
      className="scroll-mt-28 border-b border-border/60 bg-gradient-to-b from-background via-[#fdf5f7] to-background md:scroll-mt-36"
    >
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-[69px] md:py-[76px]">
        {/* Cabecera general del catálogo */}
        <div className="animate-soft-in flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-secondary/75 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Catálogo Danaya Style
            </p>
            <h2
              id="catalog-title"
              className="mt-3 font-serif text-[34px] leading-tight md:text-[44px]"
            >
              Explora por categoría.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-[15px]">
            Elige una categoría para ir directo a lo que buscas y consultar o pedir al instante por
            WhatsApp.
          </p>
        </div>

        {/* Menú rápido por categorías */}
        <nav
          aria-label="Categorías del catálogo"
          className="mt-8 rounded-2xl border border-border/80 bg-card/85 p-3 shadow-[0_8px_24px_-18px_rgba(122,74,58,0.18)] backdrop-blur-xs"
        >
          <ul className="flex items-center gap-2 overflow-x-auto px-1 sm:flex-wrap sm:overflow-visible sm:px-0">
            {CATALOG_CATEGORIES.map((category, index) => {
              const count = CATALOG_PRODUCTS.filter((p) => p.categoryId === category.id).length
              return (
                <li key={category.id} className="shrink-0">
                  <a
                    href={category.href}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border/80 bg-background px-4 py-2 text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-pink hover:bg-secondary/65 hover:text-accent"
                  >
                    <span className="font-serif text-sm text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{category.label}</span>
                    <span className="rounded-full bg-secondary/75 px-2 py-0.5 text-[11px] text-foreground tabular-nums">
                      {count}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Secciones individuales por categoría */}
        <div className="mt-12 space-y-16 md:space-y-20">
          {CATALOG_CATEGORIES.map((category, index) => {
            const items = CATALOG_PRODUCTS.filter((p) => p.categoryId === category.id)

            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`category-${category.id}-title`}
                className="scroll-mt-32 border-t border-border/60 pt-10 first:border-t-0 first:pt-0 md:scroll-mt-40"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                      Categoría {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3
                      id={`category-${category.id}-title`}
                      className="mt-2 font-serif text-[30px] leading-tight text-foreground md:text-[36px]"
                    >
                      {category.label}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{category.subtitle}</p>
                  </div>
                  <p className="inline-flex self-start rounded-full bg-secondary/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground sm:self-auto">
                    {items.length === 0
                      ? 'Próximamente'
                      : items.length === 1
                        ? '1 producto'
                        : `${items.length} productos`}
                  </p>
                </div>

                {items.length > 0 ? (
                  <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </ul>
                ) : (
                  <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-brand-pink/55 bg-secondary/20 p-6 transition-colors duration-300 hover:bg-secondary/30 sm:flex-row sm:items-center md:p-8">
                    <div className="max-w-lg">
                      <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                        <Sparkles className="size-3.5" aria-hidden="true" />
                        <span>Disponible bajo consulta</span>
                      </div>
                      <h4 className="mt-2 font-serif text-2xl text-foreground">
                        {category.emptyTitle}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {category.emptyDescription}
                      </p>
                    </div>
                    <CtaLink
                      href={buildWhatsAppUrl(category.whatsappInquiry)}
                      external
                      size="sm"
                      arrow
                      className="shrink-0"
                    >
                      Consultar por WhatsApp
                    </CtaLink>
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
