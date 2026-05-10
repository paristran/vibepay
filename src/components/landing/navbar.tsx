"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Wallet className="w-8 h-8 text-vibe-500 group-hover:text-vibe-400 transition-colors" />
              <Sparkles className="w-3 h-3 text-accent absolute -top-1 -right-1" />
            </div>
            <span className="text-xl font-bold gradient-text">VibePay</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-dark-400 hover:text-vibe-400 transition-colors text-sm font-medium"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-dark-400 hover:text-vibe-400 transition-colors text-sm font-medium"
            >
              How It Works
            </Link>
            <Link
              href="#pricing"
              className="text-dark-400 hover:text-vibe-400 transition-colors text-sm font-medium"
            >
              Pricing
            </Link>
            <Link
              href="/dashboard"
              className="text-dark-400 hover:text-vibe-400 transition-colors text-sm font-medium"
            >
              Dashboard
            </Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Log In
            </Button>
            <Button size="sm">
              Get VibePay Free
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-dark-400 hover:text-vibe-400 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass-strong border-t border-white/5"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                href="#features"
                onClick={() => setIsOpen(false)}
                className="block text-dark-400 hover:text-vibe-400 transition-colors py-2"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                onClick={() => setIsOpen(false)}
                className="block text-dark-400 hover:text-vibe-400 transition-colors py-2"
              >
                How It Works
              </Link>
              <Link
                href="#pricing"
                onClick={() => setIsOpen(false)}
                className="block text-dark-400 hover:text-vibe-400 transition-colors py-2"
              >
                Pricing
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block text-dark-400 hover:text-vibe-400 transition-colors py-2"
              >
                Dashboard
              </Link>
              <div className="pt-3 flex flex-col gap-2">
                <Button variant="outline" size="sm" className="w-full">
                  Log In
                </Button>
                <Button size="sm" className="w-full">
                  Get VibePay Free
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
