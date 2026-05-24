'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ShoppingBag, Heart } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Traje Monaco',
    subtitle: 'Doble botonadura, lana italiana',
    price: '$1,290',
    image: '/images/product-suit.jpg',
    badge: 'Nuevo',
    badgeType: 'new',
  },
  {
    id: 2,
    name: 'Noir Intense',
    subtitle: 'Eau de Parfum — 100ml',
    price: '$320',
    image: '/images/product-perfume1.jpg',
    badge: 'Exclusivo',
    badgeType: 'exclusive',
  },
  {
    id: 3,
    name: 'Overcoat Élite',
    subtitle: 'Lana merino, corte largo',
    price: '$890',
    image: '/images/product-jacket.jpg',
    badge: null,
    badgeType: null,
  },
  {
    id: 4,
    name: 'Oud Royale',
    subtitle: 'Eau de Parfum — 75ml',
    price: '$280',
    image: '/images/product-perfume2.jpg',
    badge: 'Exclusivo',
    badgeType: 'exclusive',
  },
]

interface ProductCardProps {
  product: (typeof products)[number]
}

function ProductCard({ product }: ProductCardProps) {
  const [wished, setWished] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative flex flex-col bg-card"
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-background/10 group-hover:bg-background/0 transition-colors duration-500" />

        {/* Badge */}
        {product.badge && (
          <div
            className={`absolute top-4 left-4 px-3 py-1 font-sans text-[9px] tracking-[0.3em] uppercase ${
              product.badgeType === 'exclusive'
                ? 'bg-accent text-accent-foreground'
                : 'bg-foreground text-background'
            }`}
          >
            {product.badge}
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={() => setWished(!wished)}
          aria-label="Agregar a favoritos"
          className="absolute top-4 right-4 p-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            className={`transition-colors duration-300 ${wished ? 'fill-accent text-accent' : 'text-foreground'}`}
          />
        </button>

        {/* Add to cart overlay button */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
          <button
            onClick={handleAdd}
            className="w-full py-4 bg-accent text-accent-foreground font-sans text-[10px] tracking-[0.3em] uppercase flex items-center justify-center gap-3 hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            <ShoppingBag size={14} strokeWidth={1.5} />
            {added ? '¡Agregado!' : 'Agregar al Carrito'}
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="p-5 flex flex-col gap-1 border-t border-border">
        <h3 className="font-serif text-xl font-light text-foreground">{product.name}</h3>
        <p className="font-sans text-[11px] tracking-wider text-muted-foreground">
          {product.subtitle}
        </p>
        <p className="font-sans text-sm tracking-wider text-accent mt-2 font-medium">
          {product.price}
        </p>
      </div>
    </motion.div>
  )
}

export function ProductsSection() {
  return (
    <section className="py-28 px-6 lg:px-12 max-w-screen-2xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center"
      >
        <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-accent mb-4">
          — Productos Destacados
        </p>
        <h2 className="font-serif text-5xl lg:text-6xl font-light text-foreground leading-none">
          Selección exclusiva
        </h2>
      </motion.div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mt-14"
      >
        <a
          href="#"
          className="inline-flex items-center gap-3 px-10 py-4 border border-border text-foreground font-sans text-[11px] tracking-[0.3em] uppercase hover:border-accent hover:text-accent transition-all duration-300"
        >
          Ver Toda la Colección
        </a>
      </motion.div>
    </section>
  )
}
