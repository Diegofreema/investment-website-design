"use client"
import Link from "next/link"
import { Twitter, Linkedin, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="pt-24 pb-12 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-20">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-black rounded-full" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">BlockInvest</span>
            </Link>
            <p className="text-sm text-white leading-relaxed mb-6">
              Leading the digital transformation of global asset management through secure, data-driven investment
              strategies.
            </p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 text-white hover:text-accent cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-white hover:text-accent cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 text-white hover:text-accent cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h5 className="font-bold mb-4 md:mb-6 text-white">Quick Links</h5>
            <ul className="space-y-3 md:space-y-4 text-sm text-white">
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/policy" className="hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/loan" className="hover:text-accent transition-colors">
                  Loan Application
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4 md:mb-6 text-white">Investor Portal</h5>
            <ul className="space-y-3 md:space-y-4 text-sm text-white">
              <li>
                <Link href="/investors/plans" className="hover:text-accent transition-colors">
                  Investment Plans
                </Link>
              </li>
              <li>
                <Link href="/investors/rules" className="hover:text-accent transition-colors">
                  Platform Rules
                </Link>
              </li>
              <li>
                <Link href="/investors/referral" className="hover:text-accent transition-colors">
                  Referral Program
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4 md:mb-6 text-white">Our Services</h5>
            <ul className="space-y-3 md:space-y-4 text-sm text-white">
              <li>
                <Link href="/services/real-estate" className="hover:text-accent transition-colors">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link href="/services/crypto" className="hover:text-accent transition-colors">
                  Crypto Currency
                </Link>
              </li>
              <li>
                <Link href="/services/forex" className="hover:text-accent transition-colors">
                  Forex Market
                </Link>
              </li>
              <li>
                <Link href="/services/gold" className="hover:text-accent transition-colors">
                  Gold & Commodities
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 md:pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <p className="text-xs text-white text-center md:text-left">
            © 2025 BlockInvest Group. All rights reserved. Registered ACN 063 618 057.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs text-white">
            <Link href="/policy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-accent transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
