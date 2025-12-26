"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  { name: "Beginner", rate: "2%", min: "$100", max: "$1,999", popular: false },
  { name: "Standard", rate: "3%", min: "$2,000", max: "$3,999", popular: true },
  { name: "Elite", rate: "4%", min: "$4,000", max: "$5,999", popular: false },
  { name: "Advanced", rate: "5%", min: "$6,000", max: "$7,999", popular: false },
  { name: "Premium", rate: "6%", min: "$8,000", max: "$10,999", popular: false },
  { name: "Pro", rate: "7%", min: "$10,000", max: "Unlimited", popular: false },
]

export function InvestmentPlans() {
  return (
    <section id="plans" className="py-24 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.2em] text-accent mb-4 font-semibold">Yield Tiers</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6">Investment Strategies</h3>
          <p className="text-secondary max-w-xl mx-auto">
            Choose a plan that aligns with your financial goals. All plans feature 24-hour cycles and instant
            withdrawals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative glass p-8 rounded-3xl group hover:border-accent/30 transition-all duration-500 ${plan.popular ? "border-accent/40" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-black text-[10px] font-bold uppercase rounded-full tracking-wider">
                  Most Popular
                </div>
              )}

              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-xl font-heading font-bold">{plan.name}</h4>
                  <p className="text-sm text-secondary">Daily Profit</p>
                </div>
                <div className="text-4xl font-heading font-bold text-accent">{plan.rate}</div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm py-2 border-b border-white/5">
                  <span className="text-secondary">Min Deposit</span>
                  <span className="font-medium">{plan.min}</span>
                </div>
                <div className="flex justify-between text-sm py-2 border-b border-white/5">
                  <span className="text-secondary">Max Deposit</span>
                  <span className="font-medium">{plan.max}</span>
                </div>
                <div className="flex justify-between text-sm py-2 border-b border-white/5">
                  <span className="text-secondary">Duration</span>
                  <span className="font-medium">24 Hours</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-500">
                  <Check className="w-4 h-4" />
                  <span>Instant Withdrawal</span>
                </div>
              </div>

              <Button
                className={`w-full rounded-xl py-6 ${plan.popular ? "bg-accent text-black hover:bg-accent/90" : "bg-white/5 hover:bg-white/10"}`}
              >
                Join Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
