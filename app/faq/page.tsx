import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    q: 'How do I start investing with BlockInvest?',
    a: 'Starting is simple. Create an account, verify your identity through our secure KYC process, and choose an investment plan that fits your financial goals. You can fund your account via bank transfer or cryptocurrency.',
  },
  {
    q: 'Is my investment secure?',
    a: 'Yes. We use multi-signature institutional-grade custody for digital assets and partner with regulated financial institutions for traditional assets. All real estate and commodity investments are fully insured.',
  },
  {
    q: 'What is the minimum investment amount?',
    a: 'The minimum investment varies by plan. Our Basic Plan starts as low as $100, while Institutional and Real Estate plans have higher entry points to reflect the nature of the assets.',
  },
  {
    q: 'How often can I withdraw my profits?',
    a: 'Profit distribution schedules depend on your specific plan. Most plans offer daily or weekly accruals, which can be withdrawn upon reaching the minimum withdrawal threshold.',
  },
  {
    q: 'Do you offer a referral program?',
    a: 'Yes! We have a robust multi-tier referral program. You can earn commissions by inviting friends and family to join the BlockInvest ecosystem. Check the Referral section in your dashboard for details.',
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen pt-32">
      <section className="max-w-3xl mx-auto px-6 mb-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4">
            Frequently Asked <span className="text-accent">Questions</span>
          </h1>
          <p className="text-secondary">
            Everything you need to know about the platform and your investments.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="glass px-6 rounded-2xl border-white/5"
            >
              <AccordionTrigger className="text-left font-bold hover:text-accent transition-colors py-6">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </main>
  );
}
