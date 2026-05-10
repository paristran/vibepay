"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  TrendingUp,
  Users,
  Star,
  Sparkles,
  Wallet,
  CreditCard,
  PiggyBank,
  ArrowDownUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function AnimatedCounter({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(target * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [target]);

  return (
    <span className="balance-display">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: -10 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 1, delay: 0.5, type: "spring" }}
      className="relative w-[280px] sm:w-[300px] h-[560px] sm:h-[600px]"
    >
      {/* Glow behind phone */}
      <div className="absolute inset-0 bg-gradient-to-r from-vibe-500/20 to-teal-500/20 blur-3xl rounded-full" />

      {/* Phone frame */}
      <div className="relative w-full h-full rounded-[40px] bg-dark-900 border border-white/10 overflow-hidden phone-glow">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-dark-950 rounded-b-2xl z-10" />

        {/* Screen content */}
        <div className="pt-10 px-4 h-full flex flex-col bg-gradient-to-b from-dark-900 to-dark-950">
          {/* Status bar */}
          <div className="flex justify-between items-center text-[10px] text-dark-400 mb-4 px-1">
            <span>9:41</span>
            <div className="flex gap-1">
              <div className="w-4 h-2 border border-dark-400 rounded-sm">
                <div className="w-3/4 h-full bg-vibe-500 rounded-sm" />
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-[10px] text-dark-400">Good morning</p>
              <p className="text-sm font-bold text-white">Sarah&apos;s Wallet</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-vibe-500 to-teal-500 flex items-center justify-center text-[10px] font-bold text-white">
              S
            </div>
          </div>

          {/* Balance card */}
          <div className="bg-gradient-to-r from-vibe-600 to-teal-600 rounded-2xl p-4 mb-4">
            <p className="text-[10px] text-vibe-200">Total Balance</p>
            <p className="text-2xl font-bold text-white balance-display">$4,285.50</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-vibe-200" />
              <span className="text-[10px] text-vibe-200">+12.5% this month</span>
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { icon: ArrowDownUp, label: "Send", color: "vibe" },
              { icon: CreditCard, label: "Pay", color: "teal" },
              { icon: PiggyBank, label: "Save", color: "accent" },
              { icon: Wallet, label: "Split", color: "vibe" },
            ].map((action) => (
              <div key={action.label} className="flex flex-col items-center gap-1">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    action.color === "vibe"
                      ? "bg-vibe-500/20"
                      : action.color === "teal"
                      ? "bg-teal-500/20"
                      : "bg-accent/20"
                  }`}
                >
                  <action.icon
                    className={`w-4 h-4 ${
                      action.color === "vibe"
                        ? "text-vibe-400"
                        : action.color === "teal"
                        ? "text-teal-400"
                        : "text-accent-light"
                    }`}
                  />
                </div>
                <span className="text-[8px] text-dark-400">{action.label}</span>
              </div>
            ))}
          </div>

          {/* Recent */}
          <div className="flex-1">
            <p className="text-[10px] font-semibold text-dark-300 mb-2">Recent</p>
            {[
              { name: "Mamak Corner", amount: "-$24.50", icon: "🍜" },
              { name: "Grab Ride", amount: "-$12.30", icon: "🚗" },
              { name: "From Josh", amount: "+$45.00", icon: "💰" },
            ].map((tx) => (
              <div
                key={tx.name}
                className="flex items-center justify-between py-2 border-b border-white/5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm">{tx.icon}</span>
                  <span className="text-[10px] text-white">{tx.name}</span>
                </div>
                <span
                  className={`text-[10px] font-semibold ${
                    tx.amount.startsWith("+") ? "text-vibe-400" : "text-dark-300"
                  }`}
                >
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-950/50 to-dark-950" />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-vibe-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 right-1/3 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-sm text-vibe-400 mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span>Now live in Australia & Southeast Asia</span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6"
            >
              Money Moves{" "}
              <br className="hidden sm:block" />
              <span className="gradient-text">That Hit Different</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-dark-400 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Track spending, split bills, and hit your savings goals — powered by AI.
              Made for Gen Z who want their money to work as hard as they do.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <Link href="/dashboard">
                <Button size="xl">
                  Get VibePay Free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" size="xl">
                <Play className="w-5 h-5" />
                See How It Works
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-wrap gap-8 justify-center lg:justify-start"
            >
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-white balance-display">
                  <AnimatedCounter target={200} suffix="K+" />
                </p>
                <p className="text-xs text-dark-500 mt-1">Active Users</p>
              </div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-white balance-display">
                  <AnimatedCounter target={50} prefix="$" suffix="M+" />
                </p>
                <p className="text-xs text-dark-500 mt-1">Money Tracked</p>
              </div>
              <div className="text-center flex flex-col items-center">
                <p className="text-2xl sm:text-3xl font-bold text-white balance-display">
                  4.8<span className="text-vibe-400 ml-1"><Star className="w-5 h-5 inline" /></span>
                </p>
                <p className="text-xs text-dark-500 mt-1">App Store</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
