'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Globe,
  Menu,
  X,
  Landmark,
  TrendingUp,
  ShieldCheck,
  HelpCircle,
  Info,
  FileText,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'zh', name: '中文' },
];

const navLinks = [
  {
    name: 'About Us',
    href: '/about',
    icon: <Info className="w-4 h-4" />,
  },
  {
    name: 'Investors',
    href: '#',
    icon: <TrendingUp className="w-4 h-4" />,
    sublinks: [
      { name: 'Investment Plans', href: '/investors/plans' },
      { name: 'Rules', href: '/investors/rules' },
      { name: 'Referral Program', href: '/investors/referral' },
    ],
  },
  {
    name: 'Our Services',
    href: '#',
    icon: <Landmark className="w-4 h-4" />,
    sublinks: [
      { name: 'Real Estate', href: '/services/real-estate' },
      { name: 'Agriculture', href: '/services/agriculture' },
      { name: 'Forex Market', href: '/services/forex' },
      { name: 'Gold', href: '/services/gold' },
      { name: 'Crude Oil', href: '/services/oil' },
      { name: 'Crypto Currency', href: '/services/crypto' },
    ],
  },
  {
    name: 'Loan',
    href: '/loan',
    icon: <ShieldCheck className="w-4 h-4" />,
  },
  {
    name: 'FAQ',
    href: '/faq',
    icon: <HelpCircle className="w-4 h-4" />,
  },
  {
    name: 'Policy',
    href: '/policy',
    icon: <FileText className="w-4 h-4" />,
  },
];

export function Navbar() {
  const [lang, setLang] = useState('en');
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<
    string | null
  >(null);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 m-2 md:m-4 rounded-2xl">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="font-heading font-bold text-lg md:text-xl tracking-tight text-white">
            BlockInvest
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group/dropdown"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className="flex items-center gap-1 text-sm font-medium text-white hover:text-accent transition-colors py-8"
              >
                {link.icon}
                {link.name}
                {link.sublinks && (
                  <ChevronDown className="w-3 h-3 transition-transform group-hover/dropdown:rotate-180" />
                )}
              </Link>

              {link.sublinks && (
                <AnimatePresence>
                  {activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 w-56 glass border border-white/10 rounded-xl overflow-hidden p-2 shadow-2xl backdrop-blur-2xl"
                    >
                      {link.sublinks.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-white! hover:black hover:bg-white/5 rounded-lg transition-all"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-white hover:text-accent"
              onClick={() => setIsLangOpen(!isLangOpen)}
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase">{lang}</span>
              <ChevronDown className="w-3 h-3" />
            </Button>

            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-32 glass rounded-xl overflow-hidden p-1 shadow-2xl"
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setIsLangOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      {l.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Button
            variant="ghost"
            className="text-sm font-medium text-white hover:text-accent"
          >
            Login
          </Button>
          <Button className="bg-white text-black hover:bg-zinc-200 rounded-full px-6">
            Sign Up
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/10 px-4 md:px-6 py-6 max-h-[80vh] overflow-y-auto"
          >
            <div className="space-y-4">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="border-b border-white/5 pb-4 last:border-0"
                >
                  {link.sublinks ? (
                    <>
                      <button
                        onClick={() =>
                          setActiveMobileDropdown(
                            activeMobileDropdown === link.name
                              ? null
                              : link.name
                          )
                        }
                        className="w-full flex items-center justify-between text-lg font-medium text-white! py-2"
                      >
                        <span className="flex items-center gap-2">
                          {link.icon}
                          {link.name}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            activeMobileDropdown === link.name
                              ? 'rotate-180'
                              : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {activeMobileDropdown === link.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-6 mt-2 space-y-2"
                          >
                            {link.sublinks.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={() => setIsOpen(false)}
                                className="block py-2 text-sm text-white hover:text-accent transition-colors"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2 text-lg font-medium text-white py-2"
                    >
                      {link.icon}
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 space-y-3">
                <Button
                  variant="ghost"
                  className="w-full text-white hover:text-accent border border-white/10"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Button>
                <Button
                  className="w-full bg-white text-black hover:bg-zinc-200 rounded-full"
                  onClick={() => setIsOpen(false)}
                >
                  Sign Up
                </Button>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <Globe className="w-4 h-4 text-secondary" />
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="bg-transparent text-white border border-white/10 rounded-lg px-3 py-2 text-sm"
                  >
                    {languages.map((l) => (
                      <option
                        key={l.code}
                        value={l.code}
                        className="bg-zinc-900"
                      >
                        {l.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
