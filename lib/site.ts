export const PHONE = '0986668332'
export const WHATSAPP_PHONE = '593986668332'
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hola, vi su sitio web y quiero consultar sobre sus productos y precios.'

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = buildWhatsAppUrl()

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export const CATALOG_CATEGORIES = [
  {
    id: 'prendas',
    label: 'Prendas de vestir',
    href: '#prendas',
    subtitle: 'Tops, chaquetas y piezas clave para armar tu look.',
    emptyTitle: 'Nuevas prendas muy pronto',
    emptyDescription:
      'Estamos preparando nuevos ingresos de ropa femenina. Escríbenos para conocer disponibilidad inmediata.',
    whatsappInquiry: 'Hola, quiero consultar qué prendas de vestir tienen disponibles.',
  },
  {
    id: 'carteras',
    label: 'Carteras',
    href: '#carteras',
    subtitle: 'Diseños compactos con monograma y detalles en tendencia.',
    emptyTitle: 'Nuevas carteras muy pronto',
    emptyDescription:
      'Estamos actualizando nuestra colección de carteras. Consúltanos por WhatsApp para ver modelos disponibles.',
    whatsappInquiry: 'Hola, quiero consultar qué carteras tienen disponibles.',
  },
  {
    id: 'calzado',
    label: 'Calzado',
    href: '#calzado',
    subtitle: 'Opciones pensadas para acompañar tu estilo con comodidad.',
    emptyTitle: 'Colección de calzado en camino',
    emptyDescription:
      'Próximamente publicaremos nuestros modelos disponibles aquí. Mientras tanto, consulta tallas y estilos por WhatsApp.',
    whatsappInquiry: 'Hola, quiero consultar qué modelos y tallas de calzado tienen disponibles.',
  },
  {
    id: 'accesorios',
    label: 'Accesorios',
    href: '#accesorios',
    subtitle: 'Detalles seleccionados para elevar cualquier outfit.',
    emptyTitle: 'Colección de accesorios en camino',
    emptyDescription:
      'Próximamente sumaremos nuevos accesorios al catálogo. Escríbenos por WhatsApp si buscas algún complemento.',
    whatsappInquiry: 'Hola, quiero consultar qué accesorios tienen disponibles.',
  },
] as const
