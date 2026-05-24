'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-model.jpg"
          alt="Modelo masculino con traje premium"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/30" />
      </div>

      {/* Decorative vertical line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute left-20 top-1/4 bottom-1/4 w-px bg-accent/40 origin-top hidden lg:block"
      />

      {/* Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12 pb-24 pt-32 w-full">
        <div className="max-w-3xl">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-[10px] tracking-[0.4em] uppercase text-accent mb-6"
          >
            Colección 2026 — Edición Limitada
          </motion.p>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-serif text-6xl sm:text-7xl lg:text-[90px] xl:text-[110px] font-light leading-none text-foreground text-balance mb-8"
          >
            Elegancia
            <br />
            <em className="not-italic text-foreground/70">que deja</em>
            <br />
            huella.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="font-sans text-sm leading-relaxed text-muted-foreground max-w-md mb-12 tracking-wide"
          >
            Moda masculina de alta gama y fragancias exclusivas. Diseñado para el hombre
            que define su propio estándar de excelencia.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-wrap items-center gap-6"
          >
            <a
              href="#colecciones"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-sans text-[11px] tracking-[0.25em] uppercase transition-all duration-300 hover:bg-foreground hover:text-background"
            >
              Explorar Colección
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#perfumes"
              className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/20 text-foreground font-sans text-[11px] tracking-[0.25em] uppercase transition-all duration-300 hover:border-accent hover:text-accent"
            >
              Fragancias
            </a>
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex gap-12 border-t border-border/50 pt-8"
        >
          {[
            { value: '200+', label: 'Piezas Premium' },
            { value: '48', label: 'Fragancias Exclusivas' },
            { value: '15', label: 'Años de Legado' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl font-light text-accent">{stat.value}</p>
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
