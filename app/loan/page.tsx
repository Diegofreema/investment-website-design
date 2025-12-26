import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ShieldCheck, Banknote, Clock, Percent } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LoanPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-7xl font-heading font-bold mb-6 text-white">
            Institutional <span className="text-accent">Credit.</span>
          </h1>
          <p className="text-base md:text-lg text-secondary max-w-2xl mx-auto">
            Flexible liquidity solutions for our premium investors. Leverage
            your existing portfolio to access immediate capital without
            liquidating your assets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-16 md:mb-24">
          <div className="glass p-8 md:p-10 rounded-3xl md:rounded-[3rem] border-accent/10">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-white">
              Personal Loans
            </h2>
            <div className="space-y-6 mb-8 md:mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Percent className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-white">Low Interest Rates</p>
                  <p className="text-sm text-secondary">
                    Starting at 5.5% APR fixed.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-white">Instant Approval</p>
                  <p className="text-sm text-secondary">
                    Decision within 24 hours of application.
                  </p>
                </div>
              </div>
            </div>
            <Button className="w-full bg-accent text-black hover:bg-accent/90 h-14 rounded-2xl font-bold">
              Apply for Personal Loan
            </Button>
          </div>

          <div className="glass p-8 md:p-10 rounded-3xl md:rounded-[3rem] border-white/5">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-white">
              Asset-Backed Credit
            </h2>
            <div className="space-y-6 mb-8 md:mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Banknote className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-white">LTV up to 70%</p>
                  <p className="text-sm text-secondary">
                    Borrow against your Crypto or Real Estate equity.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-white">No Credit Checks</p>
                  <p className="text-sm text-secondary">
                    Your assets serve as collateral for the facility.
                  </p>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full h-14 rounded-2xl border-white/10 hover:bg-white/5 bg-transparent text-white"
            >
              Calculate Credit Line
            </Button>
          </div>
        </div>

        <div className="bg-accent/5 rounded-3xl md:rounded-[3rem] p-8 md:p-12 border border-accent/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold mb-1 text-white">
                $50k
              </div>
              <div className="text-[10px] uppercase tracking-widest text-secondary">
                Min Loan
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold mb-1 text-white">
                $10M+
              </div>
              <div className="text-[10px] uppercase tracking-widest text-secondary">
                Max Credit
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold mb-1 text-white">
                5 Min
              </div>
              <div className="text-[10px] uppercase tracking-widest text-secondary">
                Setup Time
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold mb-1 text-white">
                No Fees
              </div>
              <div className="text-[10px] uppercase tracking-widest text-secondary">
                Prepayment
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
