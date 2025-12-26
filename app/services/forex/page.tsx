import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { RefreshCw, Globe2, Gauge } from 'lucide-react';

export default function ForexPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-7xl font-heading font-bold mb-6 md:mb-8 text-white">
              Global <span className="text-secondary">FX Markets.</span>
            </h1>
            <p className="text-base md:text-lg text-secondary">
              Direct market access to G10 and emerging market currency pairs,
              executed with ultra-low latency.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-6 py-4 rounded-2xl text-center">
              <div className="text-accent font-bold text-xl">$6.6T</div>
              <div className="text-[10px] uppercase text-secondary tracking-widest">
                Daily Volume
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              title: 'Liquidity',
              desc: 'Access deep pools of institutional liquidity for seamless execution.',
              icon: <Globe2 className="w-8 h-8 text-white" />,
            },
            {
              title: 'Automation',
              desc: 'Proprietary HFT bots that capitalize on micro-fluctuations.',
              icon: <RefreshCw className="w-8 h-8 text-white" />,
            },
            {
              title: 'Risk Control',
              desc: 'Strict stop-loss protocols and automated margin management.',
              icon: <Gauge className="w-8 h-8 text-white" />,
            },
          ].map((card, i) => (
            <div
              key={i}
              className="glass p-8 md:p-10 rounded-2xl md:rounded-3xl hover:border-accent/30 transition-all group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">
                {card.title}
              </h3>
              <p className="text-secondary leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
