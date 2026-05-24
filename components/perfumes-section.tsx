'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const fragrances = [
  {
    name: 'Noir Intense',
    family: 'Amaderado Oriental',
    notes: 'Oud — Cuero — Sándalo negro',
    description:
      'Una fragancia oscura y seductora que evoca el poder del hombre moderno. Profunda, intensa, inolvidable.',
    price: '$320',
    ml: '100ml',
    image: '/images/product-perfume1.jpg',
  },
  {
    name: 'Oud Royale',
    family: 'Ahumado Amaderado',
    notes: 'Oud — Bergamota — Ámbar',
    description:
      'La esencia de la realeza. Un aroma que comanda presencia y deja una marca indeleble en cada espacio.',
    price: '$280',
    ml: '75ml',
    image: '/images/product-perfume2.jpg',
  },
  {
    name: 'Vetiver Absolu',
    family: 'Terroso Aromático',
    notes: 'Vetiver — Cedro — Musgo',
    description:
      'Raíces profundas, carácter único. Para el hombre que conoce exactamente quién es y hacia dónde va.',
    price: '$245',
    ml: '100ml',
    image: '/images/perfume-hero.jpg',
  },
]

export function PerfumesSection() {
  return (
    <section id="perfumes" className="py-28 bg-card relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, oklch(0.72 0.06 75) 0%, transparent 60%)' }}
      />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 max-w-xl"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-accent mb-4">
            — Fragancias Exclusivas
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-foreground leading-tight">
            El aroma de
            <br />
            <em className="text-foreground/60">tu esencia</em>
          </h2>
        </motion.div>

        {/* Fragrances */}
        <div className="space-y-px bg-border">
          {fragrances.map((frag, i) => (
            <motion.div
              key={frag.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="group bg-card grid grid-cols-1 lg:grid-cols-2 gap-0"
            >
              {/* Image — alternates sides */}
              <div
                className={`relative aspect-square overflow-hidden ${
                  i % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <Image
                  src={frag.image}
                  alt={frag.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div
                className={`flex flex-col justify-center p-12 lg:p-16 ${
                  i % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-accent mb-4">
                  {frag.family}
                </p>
                <h3 className="font-serif text-4xl lg:text-5xl font-light text-foreground mb-3">
                  {frag.name}
                </h3>
                <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-6">
                  {frag.notes}
                </p>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground mb-8 max-w-sm">
                  {frag.description}
                </p>

                <div className="flex items-center gap-8 mb-8">
                  <div>
                    <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
                      Precio
                    </p>
                    <p className="font-serif text-2xl text-accent font-light">{frag.price}</p>
                  </div>
                  <div>
                    <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
                      Presentación
                    </p>
                    <p className="font-serif text-2xl text-foreground font-light">{frag.ml}</p>
                  </div>
                </div>

                <button className="self-start px-8 py-3 bg-accent text-accent-foreground font-sans text-[10px] tracking-[0.3em] uppercase hover:bg-foreground hover:text-background transition-all duration-300">
                  Añadir al Carrito
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
