"use client"

import { motion } from "framer-motion"
import { Building2, Bitcoin, Leaf, TrendingUp, Gem } from "lucide-react"

const services = [
  {
    title: "Real Estate",
    desc: "Global real estate management with over $20B in assets across primary markets.",
    icon: Building2,
    img: "/luxury-modern-architecture.jpg",
  },
  {
    title: "Cryptocurrency",
    desc: "Cutting-edge digital asset trading utilizing institutional-grade liquidity.",
    icon: Bitcoin,
    img: "/futuristic-digital-currency-data.jpg",
  },
  {
    title: "Agriculture",
    desc: "Sustainable food production investments for the next generation.",
    icon: Leaf,
    img: "/high-tech-sustainable-farming.jpg",
  },
]

export function Services() {
  return (
    <section id="products" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight mb-8">
              Investing in <br />
              <span className="text-secondary/40">the world's core sectors.</span>
            </h2>
            <p className="text-lg text-secondary mb-8">
              We leverage data and deep industry expertise to navigate complex global markets, ensuring consistent
              yields for our partners.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-6 rounded-2xl flex flex-col gap-4">
              <Gem className="w-8 h-8 text-accent" />
              <h4 className="font-bold">Gold Mining</h4>
              <p className="text-xs text-secondary">Direct exposure to precious metal extraction.</p>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col gap-4 mt-8">
              <TrendingUp className="w-8 h-8 text-accent" />
              <h4 className="font-bold">Forex Trading</h4>
              <p className="text-xs text-secondary">High-frequency currency market execution.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 bg-zinc-900">
                <img
                  src={s.img || "/placeholder.svg"}
                  alt={s.title}
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <s.icon className="w-10 h-10 mb-4 text-white" />
                  <h4 className="text-2xl font-heading font-bold text-white mb-2">{s.title}</h4>
                  <p className="text-sm text-white/70">{s.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
