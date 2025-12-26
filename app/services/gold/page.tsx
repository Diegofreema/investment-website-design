import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Gem } from 'lucide-react';

export default function GoldPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <div className="glass p-8 md:p-12 rounded-3xl md:rounded-[3rem] flex flex-col items-center text-center">
          <Gem className="w-12 h-12 md:w-16 md:h-16 text-accent mb-6 md:mb-8" />
          <h1 className="text-4xl md:text-7xl font-heading font-bold mb-6 md:mb-8 text-white">
            Precious <span className="text-accent">Metals.</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-8 md:mb-12">
            Physical gold and silver portfolios stored in secure global vaults.
            Hedge against inflation with the world's most enduring store of
            value.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-4xl text-left">
            <div className="p-6 md:p-8 bg-white/5 rounded-2xl">
              <h3 className="font-bold mb-2 text-white">Physical Custody</h3>
              <p className="text-sm text-secondary">
                LBMA-certified bullion held in high-security vaults in Zurich
                and Singapore.
              </p>
            </div>
            <div className="p-6 md:p-8 bg-white/5 rounded-2xl">
              <h3 className="font-bold mb-2 text-white">Liquidity</h3>
              <p className="text-sm text-secondary">
                Instant conversion of physical holdings to digital fiat or
                cryptocurrency.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
