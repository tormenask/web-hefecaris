'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    quote:
      'Nunca pensé que la ropa podría redefinir completamente mi presencia. Noir Maison lo hizo posible. El traje Monaco es simplemente extraordinario.',
    name: 'Alejandro Vidal',
    title: 'Director Creativo, Madrid',
  },
  {
    id: 2,
    quote:
      'Noir Intense es la fragancia que había estado buscando toda mi vida. Deja una huella que la gente recuerda días después. Absolutamente impresionante.',
    name: 'Martín Herrera',
    title: 'CEO, Buenos Aires',
  },
  {
    id: 3,
    quote:
      'El nivel de detalle y calidad supera a marcas europeas de mayor precio. Es una experiencia de compra completamente diferente al resto.',
    name: 'Carlos Mendoza',
    title: 'Arquitecto, Ciudad de México',
  },
  {
    id: 4,
    quote:
      'El overcoat que adquirí es una obra de arte. La calidad de la lana y la precisión del corte son comparables a las mejores casas italianas.',
    name: 'Rafael Suárez',
    title: 'Abogado, Bogotá',
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section className="py-28 px-6 lg:px-12 bg-secondary/30">
      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-accent mb-4">
            — Testimonios
          </p>
          <h2 className="font-serif text-5xl font-light text-foreground">
            Lo que dicen nuestros clientes
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center px-8"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-2xl lg:text-3xl font-light text-foreground leading-relaxed italic mb-10">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>

              {/* Divider */}
              <div className="w-12 h-px bg-accent mx-auto mb-6" />

              {/* Author */}
              <p className="font-sans text-sm tracking-[0.2em] text-foreground uppercase">
                {testimonials[current].name}
              </p>
              <p className="font-sans text-[11px] tracking-wider text-muted-foreground mt-1">
                {testimonials[current].title}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-12">
            <button
              onClick={prev}
              aria-label="Testimonio anterior"
              className="p-2 border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors duration-300"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Testimonio ${i + 1}`}
                  className={`w-6 h-px transition-all duration-300 ${
                    i === current ? 'bg-accent' : 'bg-border hover:bg-muted-foreground'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Siguiente testimonio"
              className="p-2 border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors duration-300"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
