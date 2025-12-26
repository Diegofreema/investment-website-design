import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Scale, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function RulesPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-4xl mx-auto px-4 md:px-6 mb-24">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-white">
            Platform <span className="text-accent">Rules</span>
          </h1>
          <p className="text-secondary">
            Guidelines for a secure and transparent investment experience.
          </p>
        </div>

        <div className="space-y-6 md:space-y-8">
          {[
            {
              icon: <Scale className="w-8 h-8 text-accent" />,
              title: 'Account Ownership',
              desc: 'Each investor is permitted only one verified account. Multiple account creation for the purpose of manipulating referral bonuses will result in immediate suspension.',
            },
            {
              icon: <CheckCircle2 className="w-8 h-8 text-accent" />,
              title: 'Withdrawal Policy',
              desc: 'Withdrawals are processed instantly for digital assets. For bank transfers, processing may take 1-3 business days depending on the jurisdiction.',
            },
            {
              icon: <AlertCircle className="w-8 h-8 text-accent" />,
              title: 'Anti-Fraud',
              desc: 'Any suspicious activity, including attempts to bypass KYC or use unauthorized payment methods, will be flagged and reported to relevant authorities.',
            },
          ].map((rule, i) => (
            <div
              key={i}
              className="glass p-6 md:p-8 rounded-2xl md:rounded-3xl flex flex-col md:flex-row gap-6"
            >
              <div className="mt-1 shrink-0">{rule.icon}</div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-3 text-white">
                  {rule.title}
                </h3>
                <p className="text-secondary leading-relaxed">{rule.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
