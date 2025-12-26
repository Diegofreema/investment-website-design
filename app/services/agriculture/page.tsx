import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function AgriculturePage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <h1 className="text-4xl md:text-7xl font-heading font-bold mb-8 md:mb-12 text-white">
          Sustainable <br />
          <span className="text-accent">Agriculture.</span>
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div className="glass p-6 md:p-8 rounded-2xl md:rounded-3xl">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-white">
              Future of Food
            </h2>
            <p className="text-secondary leading-relaxed mb-6">
              We invest in tech-enabled farming and sustainable crop production.
              From vertical farming in urban centers to high-yield industrial
              agriculture in emerging markets, we ensure food security while
              delivering stable returns.
            </p>
            <ul className="space-y-4 text-sm text-white">
              <li className="flex items-center gap-2">
                • Smart Irrigation Systems
              </li>
              <li className="flex items-center gap-2">
                • Organic Crop Certification
              </li>
              <li className="flex items-center gap-2">
                • Global Export Logistics
              </li>
            </ul>
          </div>
          <div className="rounded-2xl md:rounded-3xl overflow-hidden bg-zinc-900 min-h-75">
            <img
              src="/high-tech-sustainable-farming.jpg"
              className="w-full h-full object-cover opacity-70"
              alt="Agri Tech"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
