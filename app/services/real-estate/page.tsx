import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Building2, MapPin, Key, TrendingUp } from 'lucide-react';

export default function RealEstatePage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-16 md:mb-24">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold mb-6">
              <Building2 className="w-3 h-3" />
              Institutional Portfolios
            </div>
            <h1 className="text-4xl md:text-7xl font-heading font-bold mb-6 md:mb-8 leading-tight text-white">
              Global <br />
              <span className="text-secondary">Real Estate.</span>
            </h1>
            <p className="text-base md:text-lg text-secondary leading-relaxed mb-8">
              We provide direct access to premium commercial and residential
              properties in high-growth urban centers worldwide. Our data-driven
              acquisition strategy focuses on long-term appreciation and
              consistent rental yields.
            </p>
          </div>
          <div className="relative aspect-4/3 rounded-3xl md:rounded-[3rem] overflow-hidden">
            <img
              src="/luxury-modern-architecture.jpg"
              alt="Real Estate"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-24">
          {[
            {
              icon: <MapPin className="w-6 h-6 text-accent" />,
              title: 'Prime Locations',
              desc: 'Assets strategically located in Tier-1 global cities with high liquidity.',
            },
            {
              icon: <Key className="w-6 h-6 text-accent" />,
              title: 'Full Management',
              desc: 'Passive income without the hassle of property maintenance or tenant management.',
            },
            {
              icon: <TrendingUp className="w-6 h-6 text-accent" />,
              title: 'Capital Growth',
              desc: 'Targeted 12-15% annual appreciation across our core property portfolios.',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="glass p-6 md:p-8 rounded-2xl md:rounded-3xl"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg md:text-xl font-bold mb-3 text-white">
                {item.title}
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
