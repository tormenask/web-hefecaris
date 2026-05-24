'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react'

const footerLinks = {
  Colecciones: ['Trajes', 'Chaquetas', 'Camisas', 'Sneakers'],
  Fragancias: ['Noir Intense', 'Oud Royale', 'Vetiver Absolu', 'Toda la Colección'],
  Empresa: ['Nuestra Historia', 'Artesanía', 'Sostenibilidad', 'Prensa'],
  Soporte: ['Guía de Tallas', 'Envíos', 'Devoluciones', 'Contacto'],
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer id="contacto" className="bg-background border-t border-border">
      {/* Newsletter banner */}
      <div className="border-b border-border">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-accent mb-3">
              Newsletter Exclusivo
            </p>
            <h3 className="font-serif text-3xl lg:text-4xl font-light text-foreground">
              Acceso anticipado
              <br />
              <em className="text-foreground/60">a nuevas colecciones</em>
            </h3>
          </div>

          {subscribed ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-sans text-sm text-accent tracking-wider"
            >
              ✓ Bienvenido a Noir Maison
            </motion.p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="flex-1 bg-card border border-border px-5 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors duration-300"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-accent text-accent-foreground font-sans text-[10px] tracking-[0.3em] uppercase hover:bg-foreground hover:text-background transition-colors duration-300 flex items-center gap-2 whitespace-nowrap"
              >
                Suscribir
                <ArrowRight size={12} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <p className="font-serif text-2xl font-light tracking-[0.3em] text-foreground">
                NOIR
              </p>
              <p className="font-serif text-[11px] tracking-[0.5em] text-accent font-light">
                MAISON
              </p>
            </div>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground max-w-xs mb-8">
              Moda masculina de alta gama y fragancias exclusivas para el hombre que no
              compromete su excelencia.
            </p>
            {/* Social */}
            <div className="flex gap-4">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="p-2 border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors duration-300"
                >
                  <Icon size={14} strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="font-sans text-[9px] tracking-[0.35em] uppercase text-accent mb-5">
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-xs tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] tracking-wider text-muted-foreground">
            © 2026 Noir Maison. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {['Privacidad', 'Términos', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="font-sans text-[10px] tracking-wider text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
