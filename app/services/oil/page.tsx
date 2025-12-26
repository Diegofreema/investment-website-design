import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Droplets } from 'lucide-react';

export default function OilPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1">
            <Droplets className="w-10 h-10 md:w-12 md:h-12 text-accent mb-6" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 md:mb-8 text-white">
              Energy & Crude Oil.
            </h1>
            <p className="text-secondary leading-relaxed mb-6 md:mb-8">
              Strategic participation in the global energy supply chain. We
              trade Brent and WTI futures while maintaining direct investments
              in midstream infrastructure.
            </p>
            <div className="p-6 border-l-2 border-accent bg-white/5 rounded-r-xl">
              <p className="text-sm italic text-white">
                "Powering global industry through disciplined commodity
                allocation."
              </p>
            </div>
          </div>
          <div className="flex-1 glass aspect-square rounded-3xl md:rounded-[3rem] overflow-hidden w-full">
            <div className="w-full h-full bg-linear-to-br from-zinc-800 to-black p-8 md:p-12 flex flex-col justify-end">
              <div className="text-4xl md:text-6xl font-heading font-bold opacity-10 mb-4">
                ENERGY
              </div>
              <div className="text-accent font-bold text-sm md:text-base">
                WTI / BRENT / NATURAL GAS
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
