"use client";

import React from "react";
import Link from "next/link";
import { Wallet, Sparkles, MessageCircle, Video, Globe, Music } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Bill Split", href: "/split" },
    { label: "Savings Goals", href: "/goals" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
  Resources: [
    { label: "Help Center", href: "#" },
    { label: "API Docs", href: "#" },
    { label: "Community", href: "#" },
    { label: "Status", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

const socialLinks = [
  { icon: Globe, href: "#", label: "Instagram" },
  { icon: Music, href: "#", label: "TikTok" },
  { icon: Video, href: "#", label: "YouTube" },
  { icon: MessageCircle, href: "#", label: "Discord" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative">
                <Wallet className="w-8 h-8 text-vibe-500" />
                <Sparkles className="w-3 h-3 text-accent absolute -top-1 -right-1" />
              </div>
              <span className="text-xl font-bold gradient-text">VibePay</span>
            </Link>
            <p className="text-sm text-dark-500 max-w-xs mb-6 leading-relaxed">
              Money moves that hit different. Built for Gen Z across Australia,
              Indonesia, Vietnam, and the Philippines.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-dark-400 hover:text-vibe-400 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-dark-200 mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-dark-500 hover:text-vibe-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-600">
            &copy; {new Date().getFullYear()} VibePay. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-dark-600">
            <span>Made with love in Sydney 🇦🇺 Jakarta 🇮🇩 Ho Chi Minh City 🇻🇳 Manila 🇵🇭</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
