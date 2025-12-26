"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-b from-white/5 to-transparent blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-secondary mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Empowering $20B+ in Global Assets
          </div>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-8xl font-heading font-bold tracking-tight mb-8 leading-[0.9] text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Finance without <br />
          <span className="text-secondary/80 italic">the middleman.</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-10 text-pretty"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Experience the next generation of asset management. From Real Estate to Crypto, we bridge the gap between
          traditional and digital finance.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button size="lg" className="bg-white text-black hover:bg-zinc-200 rounded-full px-8 h-14 text-base">
            Get Started Now
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="rounded-full px-8 h-14 text-base border border-white/10 hover:bg-white/5"
          >
            View Markets
          </Button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          className="mt-24 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="relative rounded-3xl overflow-hidden glass p-4 aspect-[16/9] max-w-5xl mx-auto">
            <div className="w-full h-full rounded-2xl bg-zinc-900 overflow-hidden relative group">
              {/* Mock UI Elements */}
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
              </div>
              <img
                src="/futuristic-financial-dashboard-with-dark-theme-and.jpg"
                alt="Platform Preview"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-4 md:left-20 glass p-4 rounded-2xl w-48 hidden sm:block"
          >
            <p className="text-xs text-secondary mb-1 uppercase tracking-wider">Total Value</p>
            <p className="text-2xl font-bold">$401.84K</p>
            <div className="mt-2 text-[10px] text-green-500 font-medium">↑ +12.4% Past Day</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
            className="absolute -top-10 -right-4 md:right-20 glass p-4 rounded-2xl w-56 hidden sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-accent" />
              </div>
              <div>
                <p className="text-xs font-medium">Real Estate Deal</p>
                <p className="text-[10px] text-secondary">New York, NY</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
