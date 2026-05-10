"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, Crown, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency, type Currency, currencyRates } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    tagline: "Get started, no cap",
    priceAUD: 0,
    icon: Zap,
    features: [
      "Smart expense tracking",
      "3 savings goals",
      "Instant bill splitting",
      "Basic spending reports",
      "Multi-currency support",
    ],
    cta: "Start Free",
    popular: false,
    gradient: "from-dark-700 to-dark-800",
  },
  {
    name: "Vibe+",
    tagline: "Level up your money game",
    priceAUD: 7,
    icon: Sparkles,
    features: [
      "Everything in Free",
      "AI Financial Coach",
      "Unlimited savings goals",
      "Advanced insights & reports",
      "Spending predictions",
      "No ads, ever",
      "Priority support",
    ],
    cta: "Go Vibe+",
    popular: true,
    gradient: "from-vibe-600 to-teal-600",
  },
  {
    name: "Squad",
    tagline: "Money moves for the whole crew",
    priceAUD: 15,
    icon: Crown,
    features: [
      "Everything in Vibe+",
      "Group finance management",
      "Family expense sharing",
      "Shared savings goals",
      "Group trip budgeting",
      "Priority settlement",
      "Custom categories",
      "API access",
    ],
    cta: "Join Squad",
    popular: false,
    gradient: "from-accent to-purple-600",
  },
];

const currencies: { code: Currency; label: string; flag: string }[] = [
  { code: "AUD", label: "AUD", flag: "🇦🇺" },
  { code: "IDR", label: "IDR", flag: "🇮🇩" },
  { code: "VND", label: "VND", flag: "🇻🇳" },
  { code: "PHP", label: "PHP", flag: "🇵🇭" },
];

export default function Pricing() {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>("AUD");

  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 gradient-mesh opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-sm text-accent-light mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Simple Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black mb-4">
            Plans that <span className="gradient-text-accent">fit your vibe</span>
          </h2>
          <p className="text-lg text-dark-400 max-w-2xl mx-auto mb-8">
            Start free, upgrade when you&apos;re ready. No hidden fees, no
            surprises. Cancel anytime.
          </p>

          {/* Currency selector */}
          <div className="flex items-center justify-center gap-2">
            {currencies.map((curr) => (
              <button
                key={curr.code}
                onClick={() => setSelectedCurrency(curr.code)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                  selectedCurrency === curr.code
                    ? "bg-vibe-500/20 text-vibe-400 border border-vibe-500/30"
                    : "text-dark-500 hover:text-dark-300 border border-transparent"
                )}
              >
                <span>{curr.flag}</span>
                <span>{curr.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => {
            const convertedPrice =
              Math.round(plan.priceAUD * currencyRates[selectedCurrency] * 100) /
              100;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={cn(
                  "relative rounded-2xl overflow-hidden",
                  plan.popular && "ring-2 ring-vibe-500/50 shadow-glow"
                )}
              >
                {/* Background gradient for popular */}
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-b from-vibe-500/10 to-transparent" />
                )}

                <div className="relative glass-strong p-6 lg:p-8 h-full flex flex-col">
                  {/* Popular badge */}
                  {plan.popular && (
                    <div className="absolute -top-0 left-1/2 -translate-x-1/2">
                      <div className="bg-gradient-to-r from-vibe-500 to-teal-500 text-white text-xs font-bold px-4 py-1 rounded-b-lg">
                        Most Popular
                      </div>
                    </div>
                  )}

                  {/* Plan header */}
                  <div className="mb-6 pt-2">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center",
                          plan.popular
                            ? "bg-vibe-500/20"
                            : plan.name === "Squad"
                            ? "bg-accent/20"
                            : "bg-dark-700"
                        )}
                      >
                        <plan.icon
                          className={cn(
                            "w-5 h-5",
                            plan.popular
                              ? "text-vibe-400"
                              : plan.name === "Squad"
                              ? "text-accent-light"
                              : "text-dark-400"
                          )}
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                        <p className="text-xs text-dark-500">{plan.tagline}</p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mt-4">
                      {plan.priceAUD === 0 ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-black text-white">Free</span>
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-1">
                          <span className="text-sm text-dark-400">
                            {selectedCurrency === "IDR" || selectedCurrency === "VND"
                              ? currencyRates[selectedCurrency] > 100
                                ? formatCurrency(convertedPrice, selectedCurrency)
                                : convertedPrice.toLocaleString()
                              : ""}
                          </span>
                          <span className="text-4xl font-black text-white">
                            {selectedCurrency === "AUD" || selectedCurrency === "PHP"
                              ? formatCurrency(convertedPrice, selectedCurrency)
                              : selectedCurrency === "IDR"
                              ? `Rp${Math.round(convertedPrice).toLocaleString()}`
                              : `${Math.round(convertedPrice).toLocaleString()}₫`}
                          </span>
                          <span className="text-sm text-dark-500">/month</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={cn(
                            "w-4 h-4 mt-0.5 shrink-0",
                            plan.popular ? "text-vibe-400" : "text-dark-500"
                          )}
                        />
                        <span className="text-sm text-dark-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant={plan.popular ? "default" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-dark-500 mt-8"
        >
          All plans include bank-level security and 256-bit encryption. No credit card required to start.
        </motion.p>
      </div>
    </section>
  );
}
