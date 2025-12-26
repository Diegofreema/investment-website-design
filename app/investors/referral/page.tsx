import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Users2, Award, Gift, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ReferralPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8 leading-tight">
              Grow Together. <br />
              <span className="text-accent italic">Earn Forever.</span>
            </h1>
            <p className="text-secondary text-lg mb-10 leading-relaxed">
              Our multi-tier referral system allows you to build a passive
              income stream by introducing new investors to the BlockInvest
              ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent text-black hover:bg-accent/90 rounded-full h-14 px-8"
              >
                Get Your Link
                <Share2 className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full h-14 px-8 border-white/10 hover:bg-white/5 bg-transparent"
              >
                Program Terms
              </Button>
            </div>
          </div>
          <div className="glass p-12 rounded-[3rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] -z-10" />
            <div className="space-y-8">
              <div className="flex justify-between items-center p-6 bg-white/5 rounded-2xl border border-white/10">
                <span className="font-bold">Tier 1 Rewards</span>
                <span className="text-3xl font-heading font-bold text-accent">
                  10%
                </span>
              </div>
              <div className="flex justify-between items-center p-6 bg-white/5 rounded-2xl border border-white/10">
                <span className="font-bold">Tier 2 Rewards</span>
                <span className="text-3xl font-heading font-bold text-secondary">
                  5%
                </span>
              </div>
              <div className="flex justify-between items-center p-6 bg-white/5 rounded-2xl border border-white/10">
                <span className="font-bold">Tier 3 Rewards</span>
                <span className="text-3xl font-heading font-bold text-secondary/50">
                  2%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Users2 className="w-8 h-8 text-accent" />,
              title: 'Invite Friends',
              desc: 'Share your unique referral link with your network through social media or direct messages.',
            },
            {
              icon: <Award className="w-8 h-8 text-accent" />,
              title: 'They Invest',
              desc: 'When your referrals make their first successful deposit into any of our investment plans.',
            },
            {
              icon: <Gift className="w-8 h-8 text-accent" />,
              title: 'Earn Rewards',
              desc: 'Commissions are credited instantly to your wallet and can be withdrawn or reinvested immediately.',
            },
          ].map((step, i) => (
            <div key={i} className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 mb-6 border border-white/10">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-secondary leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
