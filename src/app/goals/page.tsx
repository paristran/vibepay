"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  Target,
  Plus,
  Flame,
  Sparkles,
  Trophy,
  TrendingUp,
  Calendar,
  CheckCircle2,
  PartyPopper,
  X,
  ArrowRight,
  Clock,
  Zap,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";

// ---- Types ----

interface Goal {
  id: string;
  name: string;
  emoji: string;
  current: number;
  target: number;
  deadline: string;
  streak: number;
  milestones: number[];
  color: string;
}

// ---- Mock Data ----

const initialGoals: Goal[] = [
  {
    id: "1",
    name: "Bali Trip",
    emoji: "🏝️",
    current: 1250,
    target: 3000,
    deadline: "Dec 2026",
    streak: 14,
    milestones: [500, 1000, 1500, 2000, 2500, 3000],
    color: "from-vibe-500 to-teal-500",
  },
  {
    id: "2",
    name: "New MacBook Pro",
    emoji: "💻",
    current: 890,
    target: 2500,
    deadline: "Mar 2027",
    streak: 7,
    milestones: [500, 1000, 1500, 2000, 2500],
    color: "from-accent to-purple-500",
  },
  {
    id: "3",
    name: "Emergency Fund",
    emoji: "🏦",
    current: 2100,
    target: 5000,
    deadline: "Jun 2027",
    streak: 21,
    milestones: [1000, 2000, 3000, 4000, 5000],
    color: "from-teal-500 to-cyan-500",
  },
  {
    id: "4",
    name: "Festival Tickets",
    emoji: "🎵",
    current: 320,
    target: 800,
    deadline: "Aug 2026",
    streak: 5,
    milestones: [200, 400, 600, 800],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "5",
    name: "New Sneakers",
    emoji: "👟",
    current: 180,
    target: 250,
    deadline: "Jul 2026",
    streak: 3,
    milestones: [100, 200, 250],
    color: "from-orange-500 to-amber-500",
  },
];

// ---- Circular Progress Component ----

function CircularProgress({
  percentage,
  size = 120,
  strokeWidth = 8,
  color,
}: {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeDasharray={circumference}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-white balance-display">
          {percentage.toFixed(0)}%
        </span>
      </div>
    </div>
  );
}

// ---- Milestone Component ----

function MilestoneMarker({
  reached,
  isLast,
  value,
}: {
  reached: boolean;
  isLast: boolean;
  value: number;
}) {
  return (
    <div className="flex flex-col items-center relative">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center shrink-0",
          reached
            ? "bg-vibe-500 text-white"
            : "bg-dark-800 text-dark-500 border border-dark-700"
        )}
      >
        {reached ? (
          <CheckCircle2 className="w-3.5 h-3.5" />
        ) : (
          <span className="text-[8px] font-bold">{value >= 1000 ? `${value / 1000}k` : value}</span>
        )}
      </motion.div>
      {!isLast && (
        <div
          className={cn(
            "w-8 h-0.5 mt-3",
            reached ? "bg-vibe-500" : "bg-dark-800"
          )}
        />
      )}
    </div>
  );
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [newGoalName, setNewGoalName] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState("");
  const [newGoalEmoji, setNewGoalEmoji] = useState("🎯");
  const [celebrateGoal, setCelebrateGoal] = useState<string | null>(null);

  const emojis = ["🎯", "🏝️", "💻", "🏠", "🚗", "📱", "🎮", "👗", "🎵", "👟", "✈️", "🏦", "💍", "🎓", "🏋️"];

  function addToGoal(goalId: string, amount: number) {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g;
        const newCurrent = Math.min(g.current + amount, g.target);
        if (newCurrent >= g.target) {
          setCelebrateGoal(goalId);
          setTimeout(() => setCelebrateGoal(null), 3000);
        }
        return { ...g, current: newCurrent };
      })
    );
  }

  function createGoal() {
    if (!newGoalName || !newGoalTarget) return;
    const goal: Goal = {
      id: String(Date.now()),
      name: newGoalName,
      emoji: newGoalEmoji,
      current: 0,
      target: parseFloat(newGoalTarget),
      deadline: "Dec 2027",
      streak: 0,
      milestones: [
        parseFloat(newGoalTarget) * 0.25,
        parseFloat(newGoalTarget) * 0.5,
        parseFloat(newGoalTarget) * 0.75,
        parseFloat(newGoalTarget),
      ],
      color: "from-vibe-500 to-teal-500",
    };
    setGoals((prev) => [...prev, goal]);
    setNewGoalName("");
    setNewGoalTarget("");
    setNewGoalEmoji("🎯");
    setShowNewGoal(false);
  }

  const totalSaved = goals.reduce((sum, g) => sum + g.current, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);
  const longestStreak = Math.max(...goals.map((g) => g.streak));

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Nav */}
      <nav className="sticky top-0 z-40 glass-strong border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <Link href="/dashboard" className="text-dark-400 hover:text-vibe-400 transition-colors text-sm">
              &larr; Dashboard
            </Link>
            <div className="flex items-center gap-2">
              <Target className="w-6 h-6 text-vibe-500" />
              <span className="text-lg font-bold gradient-text">Savings Goals</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowNewGoal(true)}>
              <Plus className="w-4 h-4" />
              New Goal
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-3 gap-4"
        >
          <Card className="p-4 text-center">
            <p className="text-xs text-dark-500 mb-1">Total Saved</p>
            <p className="text-xl sm:text-2xl font-bold gradient-text balance-display">
              {formatCurrency(totalSaved)}
            </p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-xs text-dark-500 mb-1">Total Goal</p>
            <p className="text-xl sm:text-2xl font-bold text-white balance-display">
              {formatCurrency(totalTarget)}
            </p>
          </Card>
          <Card className="p-4 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Flame className="w-3 h-3 text-orange-400" />
              <p className="text-xs text-dark-500">Best Streak</p>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-orange-400 balance-display">
              {longestStreak}d
            </p>
          </Card>
        </motion.div>

        {/* AI Suggestion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-5 gradient-border">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-accent-light" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1">AI Coach Suggestion</p>
                <p className="text-xs text-dark-400 leading-relaxed">
                  Save <span className="text-vibe-400 font-semibold">$5 more per week</span> to hit
                  your Bali trip goal <span className="text-vibe-400 font-semibold">2 weeks early</span>!
                  That&apos;s just one less coffee a week. You&apos;ve got this! 💪
                </p>
                <Button variant="ghost" size="sm" className="mt-2 px-0 text-accent-light">
                  <Zap className="w-3 h-3" />
                  See all AI tips
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Goals Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* New Goal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowNewGoal(true)}
              className="h-full rounded-2xl border-2 border-dashed border-vibe-500/20 hover:border-vibe-500/40 bg-vibe-500/5 flex flex-col items-center justify-center py-12 cursor-pointer transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-vibe-500/10 flex items-center justify-center mb-3">
                <Plus className="w-7 h-7 text-vibe-400" />
              </div>
              <p className="text-sm font-semibold text-vibe-400">New Savings Goal</p>
              <p className="text-xs text-dark-600 mt-1">Start your next money mission</p>
            </motion.div>
          </motion.div>

          {/* Goal Cards */}
          {goals.map((goal, index) => {
            const progress = (goal.current / goal.target) * 100;
            const remaining = goal.target - goal.current;
            const nextMilestone = goal.milestones.find((m) => m > goal.current);

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative"
              >
                <Card className="p-6 h-full flex flex-col relative overflow-hidden">
                  {/* Celebration overlay */}
                  <AnimatePresence>
                    {celebrateGoal === goal.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="absolute inset-0 bg-vibe-500/20 backdrop-blur-sm z-20 flex items-center justify-center rounded-2xl"
                      >
                        <div className="text-center">
                          <PartyPopper className="w-12 h-12 text-vibe-400 mx-auto mb-2" />
                          <p className="text-lg font-bold text-white">Goal Reached!</p>
                          <p className="text-sm text-vibe-300">You did it! 🎉</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Goal header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{goal.emoji}</span>
                      <div>
                        <h3 className="font-bold text-white">{goal.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <Calendar className="w-3 h-3 text-dark-500" />
                          <span className="text-xs text-dark-500">{goal.deadline}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-orange-500/10">
                      <Flame className="w-3 h-3 text-orange-400" />
                      <span className="text-[10px] font-semibold text-orange-400">
                        {goal.streak}d
                      </span>
                    </div>
                  </div>

                  {/* Circular progress */}
                  <div className="flex justify-center mb-4">
                    <CircularProgress percentage={progress} color={goal.color} />
                  </div>

                  {/* Amounts */}
                  <div className="text-center mb-4">
                    <p className="text-2xl font-bold text-white balance-display">
                      {formatCurrency(goal.current)}
                    </p>
                    <p className="text-xs text-dark-500">
                      of {formatCurrency(goal.target)} &middot; {formatCurrency(remaining)} to go
                    </p>
                  </div>

                  {/* Milestones */}
                  <div className="flex items-center justify-center gap-0 mb-4">
                    {goal.milestones.map((milestone, i) => (
                      <MilestoneMarker
                        key={i}
                        reached={goal.current >= milestone}
                        isLast={i === goal.milestones.length - 1}
                        value={milestone}
                      />
                    ))}
                  </div>

                  {/* Quick add */}
                  <div className="mt-auto flex gap-2">
                    {[5, 10, 25].map((amount) => (
                      <motion.button
                        key={amount}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToGoal(goal.id, amount)}
                        className="flex-1 py-2 rounded-xl glass text-xs font-semibold text-vibe-400 hover:bg-vibe-500/15 transition-colors"
                      >
                        +${amount}
                      </motion.button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Daily Check-in Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Daily Check-in Streak
              </h2>
              <span className="text-sm text-dark-400">Keep it going!</span>
            </div>

            {/* Week view */}
            <div className="grid grid-cols-7 gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                const isChecked = i < 5;
                return (
                  <div key={day} className="flex flex-col items-center gap-2">
                    <span className="text-[10px] text-dark-500">{day}</span>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all",
                        isChecked
                          ? "bg-gradient-to-r from-vibe-500 to-teal-500 shadow-glow"
                          : "bg-dark-800 border border-dark-700 hover:border-vibe-500/30"
                      )}
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      ) : (
                        <Star className="w-4 h-4 text-dark-600" />
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-400" />
                <span className="text-sm font-semibold text-orange-400">21 day streak</span>
              </div>
              <p className="text-xs text-dark-500">
                Check in daily to build your streak and earn rewards!
              </p>
            </div>
          </Card>
        </motion.div>
      </main>

      {/* New Goal Modal */}
      <AnimatePresence>
        {showNewGoal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowNewGoal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass-strong rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Create New Goal</h3>
                <button
                  onClick={() => setShowNewGoal(false)}
                  className="text-dark-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Emoji picker */}
                <div>
                  <label className="text-xs text-dark-400 mb-2 block">Choose an emoji</label>
                  <div className="flex flex-wrap gap-2">
                    {emojis.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => setNewGoalEmoji(emoji)}
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all",
                          newGoalEmoji === emoji
                            ? "bg-vibe-500/20 ring-2 ring-vibe-500/50 scale-110"
                            : "bg-dark-800 hover:bg-dark-700"
                        )}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Goal name */}
                <div>
                  <label className="text-xs text-dark-400 mb-1.5 block">Goal name</label>
                  <input
                    type="text"
                    value={newGoalName}
                    onChange={(e) => setNewGoalName(e.target.value)}
                    placeholder="e.g., Summer Road Trip"
                    className="w-full bg-dark-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-dark-600 outline-none border border-dark-700 focus:border-vibe-500/30 transition-colors"
                  />
                </div>

                {/* Target amount */}
                <div>
                  <label className="text-xs text-dark-400 mb-1.5 block">Target amount (AUD)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-500 text-sm">$</span>
                    <input
                      type="number"
                      value={newGoalTarget}
                      onChange={(e) => setNewGoalTarget(e.target.value)}
                      placeholder="3000"
                      className="w-full bg-dark-800 rounded-xl pl-8 pr-4 py-3 text-sm text-white placeholder:text-dark-600 outline-none border border-dark-700 focus:border-vibe-500/30 transition-colors balance-display"
                    />
                  </div>
                </div>

                {/* Create button */}
                <Button size="lg" className="w-full" onClick={createGoal}>
                  <Target className="w-5 h-5" />
                  Create Goal
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
