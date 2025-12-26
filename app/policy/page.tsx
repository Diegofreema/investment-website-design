import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function PolicyPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-12">
          Privacy & <span className="text-accent">Terms</span>
        </h1>

        <div className="space-y-12">
          <div className="prose prose-invert max-w-none">
            <h2 className="text-2xl font-bold mb-6">
              1. Data Protection Policy
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              At BlockInvest, we prioritize the security of your personal and
              financial data. We employ end-to-end encryption for all data
              transmissions and store sensitive information in disconnected,
              cold-storage environments where applicable.
            </p>
            <p className="text-secondary leading-relaxed">
              We do not sell, trade, or rent your personal identification
              information to third parties. Your data is used solely for account
              management, security verification, and providing tailored
              investment insights.
            </p>
          </div>

          <div className="prose prose-invert max-w-none">
            <h2 className="text-2xl font-bold mb-6">
              2. Investment Risk Disclosure
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              All investments involve a degree of risk. While BlockInvest
              employs sophisticated risk management strategies, the value of
              investments can fluctuate based on global market conditions,
              regulatory changes, and economic shifts.
            </p>
            <p className="text-secondary leading-relaxed">
              Past performance is not indicative of future results. We encourage
              all investors to diversify their portfolios and only invest
              capital they can afford to risk.
            </p>
          </div>

          <div className="prose prose-invert max-w-none">
            <h2 className="text-2xl font-bold mb-6">
              3. Regulatory Compliance (KYC/AML)
            </h2>
            <p className="text-secondary leading-relaxed">
              To maintain the integrity of our financial ecosystem, we adhere
              strictly to global Anti-Money Laundering (AML) and Know Your
              Customer (KYC) regulations. All users must undergo identity
              verification before engaging in significant financial
              transactions.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
