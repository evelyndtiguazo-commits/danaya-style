export type ProductCategoryId = 'prendas' | 'carteras' | 'calzado' | 'accesorios'

export interface ProductColor {
  name: string
  hex: string
}

export interface ProductItem {
  id: string
  categoryId: ProductCategoryId
  name: string
  categoryLabel: string
  description: string
  price: string
  sizes: string[]
  colors?: ProductColor[]
  image: string
  imageAlt: string
  /** 'cover' uses calibrated objectPosition; 'contain' keeps full garment silhouette uncropped. */
  imageFit?: 'cover' | 'contain'
  imagePosition?: string
}

export const CATALOG_PRODUCTS: ProductItem[] = [
  {
    id: 'sobrecamisa-jean',
    categoryId: 'prendas',
    name: 'Sobrecamisa Tipo Jean',
    categoryLabel: 'Prendas de vestir · Sobrecamisas',
    description:
      'Sobrecamisa en calidad tipo jean con cuello camisero, botones metálicos frontales, dos bolsillos de solapa en el pecho y bajo redondeado.',
    price: 'Consultar precio',
    sizes: ['26', '28', '30'],
    colors: [
      { name: 'Rosado', hex: '#f4b8c4' },
      { name: 'Crema', hex: '#f5efe6' },
      { name: 'Celeste', hex: '#93c5fd' },
      { name: 'Café', hex: '#8b5e3c' },
      { name: 'Jean', hex: '#5b7aa1' },
    ],
    image: '/images/products/sobrecamisa-jean.jpg',
    imageAlt:
      'Sobrecamisa rosada en calidad tipo jean con cuello camisero, botones metálicos, dos bolsillos frontales y puños doblados',
    imageFit: 'contain',
  },
  {
    id: 'top-corse-peplum',
    categoryId: 'prendas',
    name: 'Top Corsé Peplum',
    categoryLabel: 'Prendas de vestir · Tops',
    description:
      'Top estructurado estilo corsé con tirantes delgados ajustables, copas definidas, costuras verticales estilizadas y bajo peplum acampanado.',
    price: 'Consultar precio',
    sizes: ['Talla única'],
    colors: [
      { name: 'Rojo', hex: '#c81e2b' },
      { name: 'Amarillo', hex: '#eab308' },
      { name: 'Negro', hex: '#1c1917' },
      { name: 'Blanco', hex: '#ffffff' },
      { name: 'Celeste', hex: '#7dd3fc' },
    ],
    image: '/images/products/top-corse-peplum.jpg',
    imageAlt:
      'Top rojo estilo corsé peplum con tirantes delgados ajustables, copas definidas y bajo acampanado',
    imageFit: 'contain',
  },
  {
    id: 'chaqueta-biker-marron',
    categoryId: 'prendas',
    name: 'Chaqueta biker marrón',
    categoryLabel: 'Prendas de vestir · Chaquetas',
    description:
      'Diseño de solapas amplias, cierre diagonal, bolsillos con cremallera y broches en tono dorado. Un acabado de efecto piel para darle carácter a tu look.',
    price: 'Consultar precio',
    sizes: ['Consultar tallas'],
    image: '/images/jacket.png',
    imageAlt: 'Chaqueta biker de efecto piel marrón con cierre diagonal',
    imageFit: 'cover',
    imagePosition: '50% 45%',
  },
  {
    id: 'cartera-margaritas-cafe',
    categoryId: 'carteras',
    name: 'Cartera Monograma Margaritas',
    categoryLabel: 'Carteras · Edición Floral',
    description:
      'Diseño compacto con monograma en tono café, margaritas blancas con centro amarillo, bordes negros en contraste y herrajes en tono dorado.',
    price: '$25',
    sizes: ['Talla única'],
    image: '/images/products/cartera-margaritas-cafe.jpg',
    imageAlt:
      'Cartera café con monograma y estampado de margaritas blancas, bordes negros y herrajes dorados',
    imageFit: 'cover',
    imagePosition: '50% 54%',
  },
  {
    id: 'cartera-cafe-oscuro-cerezas',
    categoryId: 'carteras',
    name: 'Cartera Monograma Café Oscuro',
    categoryLabel: 'Carteras · Clásica',
    description:
      'Acabado en tono café oscuro con monograma clásico, detalles en negro, herrajes dorados y dije colgante de cerezas rojas.',
    price: '$25',
    sizes: ['Talla única'],
    image: '/images/products/cartera-cafe-oscuro-cerezas.jpg',
    imageAlt:
      'Cartera café oscuro con monograma, bordes negros, herrajes dorados y dije colgante de cerezas rojas',
    imageFit: 'cover',
    imagePosition: '50% 58%',
  },
  {
    id: 'cartera-snoopy-negra',
    categoryId: 'carteras',
    name: 'Cartera Edición Snoopy Negra',
    categoryLabel: 'Carteras · Edición Especial',
    description:
      'Base negra con monograma sutil, estampado ilustrado de Snoopy y Woodstock, herrajes dorados y dije colgante de cereza roja.',
    price: '$25',
    sizes: ['Talla única'],
    image: '/images/products/cartera-snoopy-negra.jpg',
    imageAlt:
      'Cartera negra con monograma sutil, estampado de Snoopy y Woodstock, herrajes dorados y dije de cereza',
    imageFit: 'cover',
    imagePosition: '50% 57%',
  },
  {
    id: 'cartera-clasica-caramelo',
    categoryId: 'carteras',
    name: 'Cartera Monograma Clásica Caramelo',
    categoryLabel: 'Carteras · Atemporal',
    description:
      'Combinación atemporal de monograma café con ribetes en tono caramelo, cierre superior, herrajes dorados y dije colgante de cereza roja.',
    price: '$25',
    sizes: ['Talla única'],
    image: '/images/products/cartera-clasica-caramelo.jpg',
    imageAlt:
      'Cartera clásica con monograma café y ribetes en tono caramelo, herrajes dorados y dije de cereza roja',
    imageFit: 'cover',
    imagePosition: '50% 62%',
  },
  {
    id: 'cartera-corazones-rosas',
    categoryId: 'carteras',
    name: 'Cartera Monograma Corazones Rosas',
    categoryLabel: 'Carteras · Romántica',
    description:
      'Tono beige claro con monograma suave, estampado de corazones en rosa pastel, herrajes dorados y dije colgante de cerezas rojas.',
    price: '$25',
    sizes: ['Talla única'],
    image: '/images/products/cartera-corazones-rosas.jpg',
    imageAlt:
      'Cartera beige claro con monograma, estampado de corazones rosas, herrajes dorados y dije de cerezas',
    imageFit: 'cover',
    imagePosition: '50% 61%',
  },
  {
    id: 'cartera-cerezas-vino',
    categoryId: 'carteras',
    name: 'Cartera Monograma Cerezas Vino',
    categoryLabel: 'Carteras · Tendencia',
    description:
      'Diseño sobre monograma café con estampado de cerezas rojas y rosadas, ribetes y etiqueta en tono vino, herrajes dorados y dije colgante.',
    price: '$25',
    sizes: ['Talla única'],
    image: '/images/products/cartera-cerezas-vino.jpg',
    imageAlt:
      'Cartera café con monograma, estampado de cerezas rojas y rosadas, bordes color vino y herrajes dorados',
    imageFit: 'cover',
    imagePosition: '50% 68%',
  },
  {
    id: 'cartera-blanca-marfil',
    categoryId: 'carteras',
    name: 'Cartera Monograma Blanca Marfil',
    categoryLabel: 'Carteras · Minimalista',
    description:
      'Acabado luminoso en blanco marfil con monograma sutil tono sobre tono, cierre superior dorado y dije colgante de cereza roja.',
    price: '$25',
    sizes: ['Talla única'],
    image: '/images/products/cartera-blanca-marfil.jpg',
    imageAlt:
      'Cartera blanco marfil con monograma tono sobre tono, cierre dorado y dije colgante de cereza roja',
    imageFit: 'cover',
    imagePosition: '50% 52%',
  },
]
