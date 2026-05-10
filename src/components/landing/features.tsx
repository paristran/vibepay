"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Receipt,
  Target,
  MessageCircle,
  Users,
  BarChart3,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Smart Expense Tracking",
    description:
      "AI automatically categorizes every transaction. Know exactly where your money goes — from Mamak Corner to Maroufla Cafe.",
    gradient: "from-vibe-500 to-teal-500",
    iconBg: "bg-vibe-500/15",
    iconColor: "text-vibe-400",
  },
  {
    icon: Receipt,
    title: "Instant Bill Split",
    description:
      "Scan a receipt, tag your mates, done. No more awkward 'you owe me' convos. Works across AUD, IDR, VND, and PHP.",
    gradient: "from-teal-500 to-cyan-500",
    iconBg: "bg-teal-500/15",
    iconColor: "text-teal-400",
  },
  {
    icon: Target,
    title: "Savings Goals",
    description:
      "Set goals, track progress, build streaks. Whether it's a Bali trip or new kicks, we keep you motivated every day.",
    gradient: "from-accent to-purple-500",
    iconBg: "bg-accent/15",
    iconColor: "text-accent-light",
  },
  {
    icon: MessageCircle,
    title: "Financial AI Coach",
    description:
      "Personalized money advice that actually makes sense. Your AI coach learns your habits and helps you save smarter.",
    gradient: "from-vibe-500 to-accent",
    iconBg: "bg-vibe-500/15",
    iconColor: "text-vibe-400",
  },
  {
    icon: Users,
    title: "Group Expenses",
    description:
      "Shared trips, flat expenses, event costs — manage it all in one place. Perfect for your next group adventure.",
    gradient: "from-teal-500 to-vibe-500",
    iconBg: "bg-teal-500/15",
    iconColor: "text-teal-400",
  },
  {
    icon: BarChart3,
    title: "Spending Insights",
    description:
      "Beautiful weekly and monthly reports that tell you what's up. See trends, set budgets, and flex your financial growth.",
    gradient: "from-accent to-pink-500",
    iconBg: "bg-accent/15",
    iconColor: "text-accent-light",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 gradient-mesh opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-sm text-vibe-400 mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Why VibePay?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black mb-4">
            Everything you need to{" "}
            <span className="gradient-text">own your money</span>
          </h2>
          <p className="text-lg text-dark-400 max-w-2xl mx-auto">
            No boring spreadsheets. No confusing jargon. Just smart tools that
            make managing money actually enjoyable.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative rounded-2xl p-6 glass-strong gradient-border overflow-hidden transition-all duration-300 hover:border-vibe-500/30"
            >
              {/* Hover gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-vibe-300 transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-dark-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
