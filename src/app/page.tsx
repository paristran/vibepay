"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  Smartphone,
  TrendingUp,
  Flame,
  Sparkles,
  Heart,
  Star,
} from "lucide-react";
import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Features from "@/components/landing/features";
import Pricing from "@/components/landing/pricing";
import Footer from "@/components/landing/footer";
import { Button } from "@/components/ui/button";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Download & Sign Up",
      description:
        "Get VibePay from the App Store or Google Play. Sign up in 30 seconds with just your phone number.",
      icon: Download,
      color: "vibe",
    },
    {
      number: "02",
      title: "Connect Your World",
      description:
        "Link your bank, add your mates, set your goals. Our AI starts learning your vibe immediately.",
      icon: Smartphone,
      color: "teal",
    },
    {
      number: "03",
      title: "Watch Your Money Grow",
      description:
        "Track, split, save, and learn. See your financial confidence skyrocket in just 2 weeks.",
      icon: TrendingUp,
      color: "accent",
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-5xl font-black mb-4">
            Get started in <span className="gradient-text">3 easy steps</span>
          </h2>
          <p className="text-lg text-dark-400 max-w-xl mx-auto">
            From zero to money pro in under a minute. Seriously.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative text-center"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-vibe-500/30 to-transparent" />
              )}

              {/* Step number */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-24 h-24 mx-auto rounded-2xl flex items-center justify-center mb-6 ${
                  step.color === "vibe"
                    ? "bg-vibe-500/10 border border-vibe-500/20"
                    : step.color === "teal"
                    ? "bg-teal-500/10 border border-teal-500/20"
                    : "bg-accent/10 border border-accent/20"
                }`}
              >
                <step.icon
                  className={`w-10 h-10 ${
                    step.color === "vibe"
                      ? "text-vibe-400"
                      : step.color === "teal"
                      ? "text-teal-400"
                      : "text-accent-light"
                  }`}
                />
              </motion.div>

              <span
                className={`text-xs font-bold tracking-widest uppercase ${
                  step.color === "vibe"
                    ? "text-vibe-500"
                    : step.color === "teal"
                    ? "text-teal-500"
                    : "text-accent"
                }`}
              >
                Step {step.number}
              </span>
              <h3 className="text-xl font-bold text-white mt-2 mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-dark-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const testimonials = [
    {
      name: "Mia",
      location: "Sydney, AU",
      text: "Literally changed how I think about money. The bill splitting is fire 🔥",
      avatar: "M",
      rating: 5,
    },
    {
      name: "Rizky",
      location: "Jakarta, ID",
      text: "Bisa split bill dengan teman-teman dengan mudah. The AI coach is actually helpful!",
      avatar: "R",
      rating: 5,
    },
    {
      name: "Linh",
      location: "HCMC, VN",
      text: "Finally an app that gets how we actually spend money. The streaks keep me motivated!",
      avatar: "L",
      rating: 5,
    },
    {
      name: "Alex",
      location: "Manila, PH",
      text: "Nakaka-help talaga for budgeting. My savings went up 40% in just one month!",
      avatar: "A",
      rating: 5,
    },
  ];

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          {/* TikTok badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-sm mb-6">
            <Flame className="w-4 h-4 text-pink-500" />
            <span className="text-pink-400 font-semibold">Trending on TikTok</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black mb-4">
            Loved by <span className="gradient-text">200K+ Gen Z</span>
          </h2>
          <p className="text-lg text-dark-400 max-w-xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our community is saying.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-strong rounded-2xl p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-vibe-500 to-teal-500 flex items-center justify-center text-white text-sm font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-dark-500">{testimonial.location}</p>
                </div>
              </div>
              <p className="text-sm text-dark-300 leading-relaxed mb-3">
                {testimonial.text}
              </p>
              <div className="flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-vibe-400 text-vibe-400"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* App store ratings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-12"
        >
          <div className="flex items-center gap-3 glass-strong rounded-xl px-5 py-3">
            <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
            <div>
              <p className="text-sm font-bold text-white">4.8 / 5.0</p>
              <p className="text-xs text-dark-500">App Store</p>
            </div>
          </div>
          <div className="flex items-center gap-3 glass-strong rounded-xl px-5 py-3">
            <Sparkles className="w-5 h-5 text-vibe-400" />
            <div>
              <p className="text-sm font-bold text-white">4.7 / 5.0</p>
              <p className="text-xs text-dark-500">Google Play</p>
            </div>
          </div>
          <div className="flex items-center gap-3 glass-strong rounded-xl px-5 py-3">
            <Flame className="w-5 h-5 text-orange-400" />
            <div>
              <p className="text-sm font-bold text-white">#1 Finance App</p>
              <p className="text-xs text-dark-500">AU & SEA</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16"
        >
          {/* Gradient bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-vibe-600 via-teal-600 to-vibe-700 opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
              Ready to vibe with your money?
            </h2>
            <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">
              Join 200,000+ Gen Z who are already winning with money.
              It&apos;s free to start, no cap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="xl"
                className="bg-white text-vibe-700 hover:bg-white/90 shadow-xl hover:shadow-2xl"
              >
                Download VibePay Free
                <Sparkles className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Learn More
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <SocialProof />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  );
}
