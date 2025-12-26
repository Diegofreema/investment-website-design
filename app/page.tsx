'use client';

import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { InvestmentPlans } from '@/components/investment-plans';
import { Footer } from '@/components/footer';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />

      {/* Dynamic Market Section - Added for polish */}
      <section className="py-16 md:py-24 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2 text-white">
                Live Market Data
              </h2>
              <p className="text-secondary text-sm">
                Real-time performance of our core asset classes.
              </p>
            </div>
            <Link
              href="/services/crypto"
              className="text-accent text-sm flex items-center gap-1 group"
            >
              View All Markets{' '}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'BTC/USD', value: '$94,201.40', change: '+4.2%' },
              { label: 'GOLD/OZ', value: '$2,641.12', change: '-0.8%' },
              { label: 'WTI CRUDE', value: '$71.84', change: '+1.5%' },
              { label: 'REAL ESTATE INDEX', value: '341.2', change: '+0.3%' },
            ].map((market, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl border-white/5"
              >
                <p className="text-[10px] uppercase tracking-widest text-white mb-2">
                  {market.label}
                </p>
                <div className="flex justify-between items-end">
                  <span className="text-xl font-bold font-mono tracking-tight text-white">
                    {market.value}
                  </span>
                  <span
                    className={`text-[10px] font-bold ${
                      market.change.startsWith('+')
                        ? 'text-green-500'
                        : 'text-red-500'
                    }`}
                  >
                    {market.change}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials or Stats Section */}
      <section className="py-16 md:py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          <div>
            <div className="text-3xl md:text-5xl font-heading font-bold mb-2 text-white">
              30+
            </div>
            <p className="text-xs md:text-sm text-white uppercase tracking-widest">
              Years Experience
            </p>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-heading font-bold mb-2 text-white">
              120+
            </div>
            <p className="text-xs md:text-sm text-white uppercase tracking-widest">
              Global Markets
            </p>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-heading font-bold mb-2 text-white">
              $20B+
            </div>
            <p className="text-xs md:text-sm text-white uppercase tracking-widest">
              Assets Managed
            </p>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-heading font-bold mb-2 text-white">
              500k+
            </div>
            <p className="text-xs md:text-sm text-white uppercase tracking-widest">
              Investors
            </p>
          </div>
        </div>
      </section>

      <InvestmentPlans />
    </main>
  );
}
