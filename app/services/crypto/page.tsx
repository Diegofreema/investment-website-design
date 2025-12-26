import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Bitcoin, Zap, Shield, BarChart3 } from 'lucide-react';

export default function CryptoPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-7xl font-heading font-bold mb-6 md:mb-8 text-white">
            Digital Asset <span className="text-accent">Execution.</span>
          </h1>
          <p className="text-base md:text-lg text-secondary max-w-2xl mx-auto">
            Leveraging proprietary algorithmic trading strategies and
            institutional liquidity to capture volatility in the decentralized
            economy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-24">
          <div className="glass p-8 md:p-12 rounded-3xl md:rounded-[3rem] border-accent/10">
            <Bitcoin className="w-10 h-10 md:w-12 md:h-12 text-accent mb-6 md:mb-8" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">
              Spot & Derivatives
            </h2>
            <p className="text-secondary leading-relaxed mb-6 md:mb-8">
              Our crypto desk manages diversified portfolios across blue-chip
              digital assets like Bitcoin and Ethereum, while utilizing advanced
              hedging strategies through futures and options to protect capital.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-white">
                <Zap className="w-4 h-4 text-accent shrink-0" />
                24/7 Algorithmic Trading
              </div>
              <div className="flex items-center gap-3 text-sm text-white">
                <Shield className="w-4 h-4 text-accent shrink-0" />
                Cold Storage Custody
              </div>
              <div className="flex items-center gap-3 text-sm text-white">
                <BarChart3 className="w-4 h-4 text-accent shrink-0" />
                Real-time Yield Distribution
              </div>
            </div>
          </div>
          <div className="bg-zinc-900 rounded-3xl md:rounded-[3rem] overflow-hidden relative min-h-75">
            <img
              src="/futuristic-digital-currency-data.jpg"
              alt="Crypto Data"
              className="w-full h-full object-cover opacity-60"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
