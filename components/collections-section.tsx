'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const collections = [
  {
    id: 'trajes',
    label: 'Trajes',
    description: 'Corte impecable',
    image: '/images/collection-suits.jpg',
    count: '42 piezas',
  },
  {
    id: 'chaquetas',
    label: 'Chaquetas',
    description: 'Cuero & tela premium',
    image: '/images/collection-jackets.jpg',
    count: '28 piezas',
  },
  {
    id: 'camisas',
    label: 'Camisas',
    description: 'Algodón egipcio',
    image: '/images/collection-shirts.jpg',
    count: '35 piezas',
  },
  {
    id: 'sneakers',
    label: 'Sneakers',
    description: 'Lujo en movimiento',
    image: '/images/collection-sneakers.jpg',
    count: '18 modelos',
  },
  {
    id: 'perfumes',
    label: 'Perfumes',
    description: 'Fragancias únicas',
    image: '/images/collection-perfumes.jpg',
    count: '48 fragancias',
  },
  {
    id: 'accesorios',
    label: 'Accesorios',
    description: 'El detalle que define',
    image: '/images/collection-accessories.jpg',
    count: '60+ piezas',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

export function CollectionsSection() {
  return (
    <section id="colecciones" className="py-28 px-6 lg:px-12 max-w-screen-2xl mx-auto">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
      >
        <div>
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-accent mb-4">
            — Colecciones
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-foreground leading-none">
            Diseñado para
            <br />
            <em className="text-foreground/60">el hombre moderno</em>
          </h2>
        </div>
        <a
          href="#"
          className="group inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-accent transition-colors duration-300 whitespace-nowrap"
        >
          Ver todo
          <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
      >
        {collections.map((col) => (
          <motion.div
            key={col.id}
            variants={cardVariants}
            className="group relative overflow-hidden bg-background cursor-pointer aspect-[4/5]"
          >
            {/* Image */}
            <Image
              src={col.image}
              alt={col.label}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-background/40 transition-opacity duration-500 group-hover:bg-background/20" />

            {/* Bottom overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                <p className="font-sans text-[9px] tracking-[0.35em] uppercase text-accent mb-2">
                  {col.count}
                </p>
                <h3 className="font-serif text-3xl font-light text-foreground mb-1">
                  {col.label}
                </h3>
                <p className="font-sans text-xs text-muted-foreground tracking-wider">
                  {col.description}
                </p>
              </div>

              {/* CTA Arrow */}
              <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-accent">
                  Explorar
                </span>
                <ArrowRight size={12} className="text-accent" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
