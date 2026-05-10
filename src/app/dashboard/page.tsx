"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wallet,
  Plus,
  Receipt,
  Target,
  ArrowRightLeft,
  TrendingUp,
  TrendingDown,
  Coffee,
  ShoppingBag,
  Utensils,
  Car,
  Home,
  Gamepad2,
  Heart,
  Flame,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Sparkles,
  ChevronRight,
  Calendar,
  Zap,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatCurrency, getRelativeTime } from "@/lib/utils";

// ---- Mock Data ----

const weeklySpending = [
  { day: "Mon", amount: 45, label: "Mon" },
  { day: "Tue", amount: 82, label: "Tue" },
  { day: "Wed", amount: 23, label: "Wed" },
  { day: "Thu", amount: 67, label: "Thu" },
  { day: "Fri", amount: 120, label: "Fri" },
  { day: "Sat", amount: 95, label: "Sat" },
  { day: "Sun", amount: 38, label: "Sun" },
];

const categoryData = [
  { name: "Food & Drinks", value: 320, color: "#10b981" },
  { name: "Shopping", value: 180, color: "#14b8a6" },
  { name: "Transport", value: 95, color: "#8b5cf6" },
  { name: "Entertainment", value: 75, color: "#f59e0b" },
  { name: "Bills", value: 220, color: "#ef4444" },
];

const recentTransactions = [
  {
    id: "1",
    name: "Maroufla Cafe",
    category: "Food & Drinks",
    amount: -8.5,
    icon: Coffee,
    date: new Date(Date.now() - 1000 * 60 * 30),
    color: "text-vibe-400",
    bgColor: "bg-vibe-500/15",
  },
  {
    id: "2",
    name: "Grab Ride to Uni",
    category: "Transport",
    amount: -14.3,
    icon: Car,
    date: new Date(Date.now() - 1000 * 60 * 60 * 2),
    color: "text-teal-400",
    bgColor: "bg-teal-500/15",
  },
  {
    id: "3",
    name: "Josh paid you back",
    category: "Bill Split",
    amount: 45.0,
    icon: ArrowRightLeft,
    date: new Date(Date.now() - 1000 * 60 * 60 * 5),
    color: "text-accent-light",
    bgColor: "bg-accent/15",
  },
  {
    id: "4",
    name: "Warung Padang",
    category: "Food & Drinks",
    amount: -12.0,
    icon: Utensils,
    date: new Date(Date.now() - 1000 * 60 * 60 * 8),
    color: "text-vibe-400",
    bgColor: "bg-vibe-500/15",
  },
  {
    id: "5",
    name: "Netflix Subscription",
    category: "Entertainment",
    amount: -22.99,
    icon: Gamepad2,
    date: new Date(Date.now() - 1000 * 60 * 60 * 24),
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/15",
  },
  {
    id: "6",
    name: "Rent Payment",
    category: "Bills",
    amount: -450.0,
    icon: Home,
    date: new Date(Date.now() - 1000 * 60 * 60 * 48),
    color: "text-red-400",
    bgColor: "bg-red-500/15",
  },
  {
    id: "7",
    name: "Cotton On",
    category: "Shopping",
    amount: -67.5,
    icon: ShoppingBag,
    date: new Date(Date.now() - 1000 * 60 * 60 * 72),
    color: "text-pink-400",
    bgColor: "bg-pink-500/15",
  },
];

const savingsGoals = [
  {
    id: "1",
    name: "Bali Trip",
    emoji: "🏝️",
    current: 1250,
    target: 3000,
    deadline: "Dec 2026",
    streak: 14,
  },
  {
    id: "2",
    name: "New MacBook",
    emoji: "💻",
    current: 890,
    target: 2500,
    deadline: "Mar 2027",
    streak: 7,
  },
  {
    id: "3",
    name: "Emergency Fund",
    emoji: "🏦",
    current: 2100,
    target: 5000,
    deadline: "Jun 2027",
    streak: 21,
  },
];

const friendsActivity = [
  { name: "Josh", avatar: "J", action: "split dinner with you", time: "2h ago", amount: "$32.50" },
  { name: "Mia", avatar: "M", action: "hit her savings goal", time: "5h ago", amount: "" },
  { name: "Linh", avatar: "L", action: "added an expense", time: "1d ago", amount: "$15.00" },
  { name: "Rizky", avatar: "R", action: "settled up with you", time: "2d ago", amount: "$28.00" },
];

// ---- Components ----

function AnimatedBalance({ target }: { target: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [target]);

  return (
    <span className="balance-display">
      {formatCurrency(displayValue)}
    </span>
  );
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-xl px-4 py-3 shadow-card">
        <p className="text-xs text-dark-400">{label}</p>
        <p className="text-sm font-bold text-vibe-400">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
}

export default function DashboardPage() {
  const [streak, setStreak] = useState(14);

  const totalBalance = 4285.5;
  const totalSpentThisWeek = weeklySpending.reduce((sum, d) => sum + d.amount, 0);
  const totalSpentLastWeek = 380;
  const spentChange = ((totalSpentThisWeek - totalSpentLastWeek) / totalSpentLastWeek * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Top navigation */}
      <nav className="sticky top-0 z-40 glass-strong border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Wallet className="w-7 h-7 text-vibe-500" />
              <span className="text-lg font-bold gradient-text">VibePay</span>
            </Link>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg bg-vibe-500/10 border border-vibe-500/20">
                <Flame className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-semibold text-vibe-400">{streak} day streak</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-vibe-500 to-teal-500 flex items-center justify-center text-sm font-bold text-white">
                S
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-vibe-600 via-teal-600 to-vibe-700" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-white/70 font-medium">Total Balance</p>
                <div className="flex items-center gap-1 text-white/70">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs">May 2026</span>
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
                <AnimatedBalance target={totalBalance} />
              </h1>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5 text-sm text-white/80">
                  {Number(spentChange) > 0 ? (
                    <TrendingDown className="w-4 h-4 text-red-300" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-green-300" />
                  )}
                  <span>
                    {Number(spentChange) > 0 ? "+" : ""}
                    {spentChange}% vs last week
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-white/80">
                  <span>Spent this week: {formatCurrency(totalSpentThisWeek)}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-4 gap-3"
        >
          {[
            { icon: Plus, label: "Add Expense", href: "/dashboard", color: "vibe" },
            { icon: Receipt, label: "Split Bill", href: "/split", color: "teal" },
            { icon: Target, label: "Set Goal", href: "/goals", color: "accent" },
            { icon: ArrowRightLeft, label: "Transfer", href: "/dashboard", color: "vibe" },
          ].map((action) => (
            <Link key={action.label} href={action.href}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl glass-strong cursor-pointer group"
              >
                <div
                  className={cn(
                    "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform",
                    action.color === "vibe"
                      ? "bg-vibe-500/15"
                      : action.color === "teal"
                      ? "bg-teal-500/15"
                      : "bg-accent/15"
                  )}
                >
                  <action.icon
                    className={cn(
                      "w-5 h-5 sm:w-6 sm:h-6",
                      action.color === "vibe"
                        ? "text-vibe-400"
                        : action.color === "teal"
                        ? "text-teal-400"
                        : "text-accent-light"
                    )}
                  />
                </div>
                <span className="text-[10px] sm:text-xs text-dark-400 font-medium">
                  {action.label}
                </span>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column: charts and transactions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Spending Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-bold text-white">Weekly Spending</h2>
                    <p className="text-sm text-dark-400">{formatCurrency(totalSpentThisWeek)} this week</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span className="text-xs text-dark-400 font-medium">Daily log streak: {streak}d</span>
                  </div>
                </div>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklySpending} barCategoryGap="20%">
                      <XAxis
                        dataKey="label"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#64748b", fontSize: 12 }}
                      />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip />} cursor={false} />
                      <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                        {weeklySpending.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={index === 4 ? "#10b981" : "rgba(16, 185, 129, 0.25)"}
                            className="transition-all duration-300"
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.div>

            {/* Recent Transactions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white">Recent Transactions</h2>
                  <button className="text-xs text-vibe-400 hover:text-vibe-300 font-medium flex items-center gap-1">
                    View All <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="space-y-1">
                  {recentTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between py-3 px-2 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", tx.bgColor)}>
                          <tx.icon className={cn("w-5 h-5", tx.color)} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white group-hover:text-vibe-300 transition-colors">
                            {tx.name}
                          </p>
                          <p className="text-xs text-dark-500">
                            {tx.category} &middot; {getRelativeTime(tx.date)}
                          </p>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "text-sm font-semibold balance-display",
                          tx.amount > 0 ? "text-vibe-400" : "text-dark-300"
                        )}
                      >
                        {tx.amount > 0 ? "+" : ""}
                        {formatCurrency(Math.abs(tx.amount))}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Right column: goals, friends, breakdown */}
          <div className="space-y-6">
            {/* Spending Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold text-white mb-4">Spending Breakdown</h2>
                <div className="h-[180px] mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                        strokeWidth={0}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="glass-strong rounded-xl px-3 py-2 shadow-card">
                                <p className="text-xs text-dark-400">{payload[0].name}</p>
                                <p className="text-sm font-bold text-white">{formatCurrency(payload[0].value as number)}</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {categoryData.map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="text-xs text-dark-400">{cat.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-dark-300">
                        {formatCurrency(cat.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Savings Goals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white">Savings Goals</h2>
                  <Link href="/goals">
                    <button className="text-xs text-vibe-400 hover:text-vibe-300 font-medium flex items-center gap-1">
                      View All <ChevronRight className="w-3 h-3" />
                    </button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {savingsGoals.map((goal) => {
                    const progress = (goal.current / goal.target) * 100;
                    return (
                      <div key={goal.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{goal.emoji}</span>
                            <div>
                              <p className="text-sm font-medium text-white">{goal.name}</p>
                              <p className="text-[10px] text-dark-500">{goal.deadline}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-white balance-display">
                              {formatCurrency(goal.current)}
                            </p>
                            <p className="text-[10px] text-dark-500">
                              of {formatCurrency(goal.target)}
                            </p>
                          </div>
                        </div>
                        <div className="relative h-2 rounded-full bg-dark-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-vibe-500 to-teal-500"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-vibe-400 font-medium">
                            {progress.toFixed(0)}%
                          </span>
                          <div className="flex items-center gap-1">
                            <Flame className="w-3 h-3 text-orange-400" />
                            <span className="text-[10px] text-dark-500">{goal.streak}d streak</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>

            {/* Friends Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold text-white mb-4">Friends Activity</h2>
                <div className="space-y-3">
                  {friendsActivity.map((activity, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-vibe-500 to-teal-500 flex items-center justify-center text-xs font-bold text-white shrink-0">
                        {activity.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-dark-300">
                          <span className="font-semibold text-white">{activity.name}</span>{" "}
                          {activity.action}
                        </p>
                        <p className="text-[10px] text-dark-500">{activity.time}</p>
                      </div>
                      {activity.amount && (
                        <span className="text-xs font-semibold text-vibe-400 shrink-0">
                          {activity.amount}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* AI Suggestion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <Card className="p-6 gradient-border">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-accent-light" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">AI Coach Says</p>
                    <p className="text-xs text-dark-400 leading-relaxed">
                      You&apos;re spending 23% more on food this week. Try cooking at home
                      2 more days to save {formatCurrency(45)} and stay on track for your
                      Bali trip! 🏝️
                    </p>
                    <Button variant="ghost" size="sm" className="mt-2 px-0 text-accent-light">
                      <Zap className="w-3 h-3" />
                      Get more tips
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
