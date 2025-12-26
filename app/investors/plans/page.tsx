import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { InvestmentPlans } from '@/components/investment-plans';

export default function InvestmentPlansPage() {
  return (
    <main className="min-h-screen pt-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-12">
        <h1 className="text-3xl md:text-6xl font-heading font-bold mb-4 text-white">
          Investment <span className="text-accent">Plans</span>
        </h1>
        <p className="text-secondary max-w-2xl">
          Detailed overview of our institutional-grade yield strategies. Select
          the tier that matches your capital allocation strategy.
        </p>
      </div>
      <InvestmentPlans />
    </main>
  );
}
