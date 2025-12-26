import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Shield, Target, Users, Globe } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32">
      <Navbar />
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Redefining Global <br />
            <span className="text-accent">Asset Management</span>
          </h1>
          <p className="text-secondary text-lg max-w-2xl mx-auto">
            BlockInvest is a premier financial consortium dedicated to bridging the gap between traditional investment
            vehicles and the digital frontier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="glass p-8 rounded-3xl">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-secondary leading-relaxed">
              To provide institutional-grade investment opportunities to global investors by leveraging cutting-edge
              technology, deep market analysis, and a commitment to transparency. We empower our clients to build
              generational wealth across diverse asset classes.
            </p>
          </div>
          <div className="glass p-8 rounded-3xl border-accent/20">
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-secondary leading-relaxed">
              To become the world's most trusted platform for diversified asset management, where every individual has
              the tools and access to participate in the growth of global markets, from real estate to decentralized
              finance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Shield className="w-6 h-6 text-accent" />,
              title: "Security First",
              desc: "Military-grade encryption and institutional custody solutions.",
            },
            {
              icon: <Target className="w-6 h-6 text-accent" />,
              title: "Precision",
              desc: "Data-driven strategies designed for consistent high-yield performance.",
            },
            {
              icon: <Users className="w-6 h-6 text-accent" />,
              title: "Client Focused",
              desc: "Dedicated support and personalized portfolio management.",
            },
            {
              icon: <Globe className="w-6 h-6 text-accent" />,
              title: "Global Reach",
              desc: "Access to markets across 120+ countries and territories.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/2 italic">
              <div className="mb-4">{item.icon}</div>
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-secondary">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  )
}
