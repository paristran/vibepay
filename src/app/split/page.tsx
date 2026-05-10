"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  Receipt,
  Camera,
  Plus,
  Minus,
  Check,
  X,
  UserPlus,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Clock,
  Split,
  CheckCircle2,
  PartyPopper,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";

// ---- Types ----

interface Friend {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

interface BillItem {
  id: string;
  name: string;
  price: number;
  assignedTo: string[];
}

interface Settlement {
  from: string;
  to: string;
  amount: number;
}

// ---- Mock Data ----

const availableFriends: Friend[] = [
  { id: "josh", name: "Josh", avatar: "J", color: "from-vibe-500 to-teal-500" },
  { id: "mia", name: "Mia", avatar: "M", color: "from-accent to-purple-500" },
  { id: "linh", name: "Linh", avatar: "L", color: "from-teal-500 to-cyan-500" },
  { id: "rizky", name: "Rizky", avatar: "R", color: "from-orange-500 to-amber-500" },
  { id: "alex", name: "Alex", avatar: "A", color: "from-pink-500 to-rose-500" },
  { id: "sam", name: "Sam", avatar: "S", color: "from-blue-500 to-indigo-500" },
];

const recentSplits = [
  {
    id: "rs1",
    name: "Dinner at Mamak Corner",
    total: 87.5,
    people: 4,
    date: "2h ago",
    settled: true,
    emoji: "🍜",
  },
  {
    id: "rs2",
    name: "Grab ride to Bondi",
    total: 32.0,
    people: 3,
    date: "1d ago",
    settled: false,
    emoji: "🚗",
  },
  {
    id: "rs3",
    name: "Movie tickets",
    total: 56.0,
    people: 2,
    date: "3d ago",
    settled: true,
    emoji: "🎬",
  },
  {
    id: "rs4",
    name: "Warung lunch",
    total: 45.0,
    people: 5,
    date: "5d ago",
    settled: true,
    emoji: "🍛",
  },
];

export default function SplitPage() {
  const [addedFriends, setAddedFriends] = useState<Friend[]>([
    availableFriends[0],
    availableFriends[1],
  ]);
  const [billItems, setBillItems] = useState<BillItem[]>([
    { id: "1", name: "Nasi Goreng x2", price: 28.0, assignedTo: ["josh", "mia"] },
    { id: "2", name: "Mie Goreng", price: 14.0, assignedTo: ["josh"] },
    { id: "3", name: "Satay Platter", price: 22.0, assignedTo: ["josh", "mia"] },
    { id: "4", name: "Es Teh Manis x3", price: 10.5, assignedTo: ["josh", "mia"] },
    { id: "5", name: "Rendang", price: 18.0, assignedTo: ["mia"] },
  ]);
  const [taxPercent, setTaxPercent] = useState(10);
  const [tipPercent, setTipPercent] = useState(0);
  const [showSettlement, setShowSettlement] = useState(false);
  const [settled, setSettled] = useState(false);

  const allParticipants = ["You", ...addedFriends.map((f) => f.name)];
  const allIds = ["you", ...addedFriends.map((f) => f.id)];

  const subtotal = billItems.reduce((sum, item) => sum + item.price, 0);
  const taxAmount = subtotal * (taxPercent / 100);
  const tipAmount = subtotal * (tipPercent / 100);
  const total = subtotal + taxAmount + tipAmount;

  function toggleItemAssignment(itemId: string, friendId: string) {
    setBillItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const isAssigned = item.assignedTo.includes(friendId);
        return {
          ...item,
          assignedTo: isAssigned
            ? item.assignedTo.filter((id) => id !== friendId)
            : [...item.assignedTo, friendId],
        };
      })
    );
  }

  function addFriend(friend: Friend) {
    if (!addedFriends.find((f) => f.id === friend.id)) {
      setAddedFriends((prev) => [...prev, friend]);
    }
  }

  function removeFriend(friendId: string) {
    setAddedFriends((prev) => prev.filter((f) => f.id !== friendId));
    setBillItems((prev) =>
      prev.map((item) => ({
        ...item,
        assignedTo: item.assignedTo.filter((id) => id !== friendId),
      }))
    );
  }

  function addNewItem() {
    const id = String(Date.now());
    setBillItems((prev) => [
      ...prev,
      { id, name: "New Item", price: 0, assignedTo: allIds },
    ]);
  }

  function removeItem(itemId: string) {
    setBillItems((prev) => prev.filter((item) => item.id !== itemId));
  }

  function updateItem(itemId: string, field: "name" | "price", value: string | number) {
    setBillItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      )
    );
  }

  function calculateSplits(): Record<string, number> {
    const splits: Record<string, number> = {};
    for (const id of allIds) {
      splits[id] = 0;
    }

    for (const item of billItems) {
      const shareCount = item.assignedTo.length || 1;
      const sharePerPerson = item.price / shareCount;
      for (const personId of item.assignedTo) {
        if (splits[personId] !== undefined) {
          splits[personId] += sharePerPerson;
        }
      }
    }

    for (const id of allIds) {
      const proportion = splits[id] / (subtotal || 1);
      splits[id] = splits[id] + splits[id] * (taxPercent / 100) + splits[id] * (tipPercent / 100);
    }

    return splits;
  }

  const splits = calculateSplits();

  function calculateSettlements(): Settlement[] {
    const balances: Record<string, number> = {};
    for (const id of allIds) {
      balances[id] = splits[id] - total / allIds.length;
    }

    const debtors = Object.entries(balances)
      .filter(([, balance]) => balance < -0.01)
      .sort(([, a], [, b]) => a - b);
    const creditors = Object.entries(balances)
      .filter(([, balance]) => balance > 0.01)
      .sort(([, a], [, b]) => b - a);

    const settlements: Settlement[] = [];
    let di = 0;
    let ci = 0;

    while (di < debtors.length && ci < creditors.length) {
      const [debtorId, debtorBal] = debtors[di];
      const [creditorId, creditorBal] = creditors[ci];
      const amount = Math.min(-debtorBal, creditorBal);

      settlements.push({ from: debtorId, to: creditorId, amount });
      debtors[di] = [debtorId, debtorBal + amount];
      creditors[ci] = [creditorId, creditorBal - amount];

      if (Math.abs(debtors[di][1]) < 0.01) di++;
      if (Math.abs(creditors[ci][1]) < 0.01) ci++;
    }

    return settlements;
  }

  const settlements = calculateSettlements();

  const getNameForId = (id: string) => {
    if (id === "you") return "You";
    const friend = addedFriends.find((f) => f.id === id);
    return friend?.name || id;
  };

  const getAvatarForId = (id: string) => {
    if (id === "you") return "S";
    const friend = addedFriends.find((f) => f.id === id);
    return friend?.avatar || "?";
  };

  const getColorForId = (id: string) => {
    if (id === "you") return "from-vibe-500 to-teal-500";
    const friend = addedFriends.find((f) => f.id === id);
    return friend?.color || "from-gray-500 to-gray-600";
  };

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Nav */}
      <nav className="sticky top-0 z-40 glass-strong border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="text-dark-400 hover:text-vibe-400 transition-colors">
                &larr; Dashboard
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Wallet className="w-6 h-6 text-vibe-500" />
              <span className="text-lg font-bold gradient-text">Split Bill</span>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Receipt Scanner Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Receipt className="w-5 h-5 text-vibe-400" />
                Scan or Enter Receipt
              </h2>
              <Button variant="ghost" size="sm" className="text-vibe-400">
                <Camera className="w-4 h-4" />
                Scan
              </Button>
            </div>

            {/* Receipt placeholder */}
            <div className="relative rounded-xl border-2 border-dashed border-vibe-500/20 bg-vibe-500/5 p-8 text-center mb-6 hover:border-vibe-500/40 transition-colors cursor-pointer">
              <Camera className="w-10 h-10 text-vibe-500/50 mx-auto mb-3" />
              <p className="text-sm text-dark-400">
                Snap a photo of your receipt or enter items manually
              </p>
              <p className="text-xs text-dark-600 mt-1">
                AI will auto-detect items and prices
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Add Friends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-teal-400" />
              Split With
            </h2>

            {/* Added friends chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              {/* You chip */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-vibe-500/15 border border-vibe-500/30">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-vibe-500 to-teal-500 flex items-center justify-center text-[10px] font-bold text-white">
                  S
                </div>
                <span className="text-sm text-vibe-300 font-medium">You</span>
              </div>

              {addedFriends.map((friend) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/10 group"
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-gradient-to-r ${friend.color} flex items-center justify-center text-[10px] font-bold text-white`}
                  >
                    {friend.avatar}
                  </div>
                  <span className="text-sm text-dark-200 font-medium">{friend.name}</span>
                  <button
                    onClick={() => removeFriend(friend.id)}
                    className="ml-1 text-dark-500 hover:text-red-400 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}

              {/* Add friend button */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-dashed border-dark-600 text-dark-500 hover:border-vibe-500/30 hover:text-vibe-400 transition-colors text-sm">
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
                {/* Dropdown */}
                <div className="absolute top-full left-0 mt-2 w-48 glass-strong rounded-xl overflow-hidden shadow-card z-20 hidden group-hover:block">
                  {availableFriends
                    .filter((f) => !addedFriends.find((af) => af.id === f.id))
                    .map((friend) => (
                      <button
                        key={friend.id}
                        onClick={() => addFriend(friend)}
                        className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-dark-300 hover:bg-vibe-500/10 hover:text-vibe-400 transition-colors"
                      >
                        <div
                          className={`w-6 h-6 rounded-full bg-gradient-to-r ${friend.color} flex items-center justify-center text-[10px] font-bold text-white`}
                        >
                          {friend.avatar}
                        </div>
                        {friend.name}
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Itemized Bill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">Itemized Bill</h2>
              <Button variant="ghost" size="sm" onClick={addNewItem}>
                <Plus className="w-4 h-4" />
                Add Item
              </Button>
            </div>

            <div className="space-y-2">
              {billItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-xl glass p-4"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, "name", e.target.value)}
                      className="flex-1 bg-transparent text-sm text-white font-medium outline-none placeholder:text-dark-600"
                      placeholder="Item name"
                    />
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-dark-500">$</span>
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) =>
                          updateItem(item.id, "price", parseFloat(e.target.value) || 0)
                        }
                        className="w-20 bg-transparent text-sm text-vibe-400 font-semibold text-right outline-none balance-display"
                        step="0.01"
                      />
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-dark-600 hover:text-red-400 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Assignment chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {/* You */}
                    <button
                      onClick={() => toggleItemAssignment(item.id, "you")}
                      className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all",
                        item.assignedTo.includes("you")
                          ? "bg-vibe-500/20 text-vibe-400 border border-vibe-500/30"
                          : "bg-dark-800 text-dark-500 border border-transparent"
                      )}
                    >
                      <div className="w-4 h-4 rounded-full bg-gradient-to-r from-vibe-500 to-teal-500 flex items-center justify-center text-[7px] font-bold text-white">
                        S
                      </div>
                      You
                      {item.assignedTo.includes("you") && <Check className="w-3 h-3" />}
                    </button>

                    {addedFriends.map((friend) => (
                      <button
                        key={friend.id}
                        onClick={() => toggleItemAssignment(item.id, friend.id)}
                        className={cn(
                          "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all",
                          item.assignedTo.includes(friend.id)
                            ? "bg-vibe-500/20 text-vibe-400 border border-vibe-500/30"
                            : "bg-dark-800 text-dark-500 border border-transparent"
                        )}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-gradient-to-r ${friend.color} flex items-center justify-center text-[7px] font-bold text-white`}
                        >
                          {friend.avatar}
                        </div>
                        {friend.name}
                        {item.assignedTo.includes(friend.id) && (
                          <Check className="w-3 h-3" />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Subtotal</span>
                <span className="text-dark-300 font-medium">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-dark-400">Tax ({taxPercent}%)</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTaxPercent(Math.max(0, taxPercent - 1))}
                    className="w-6 h-6 rounded-md bg-dark-800 text-dark-400 hover:text-vibe-400 flex items-center justify-center"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-dark-300 font-medium w-16 text-right">
                    {formatCurrency(taxAmount)}
                  </span>
                  <button
                    onClick={() => setTaxPercent(taxPercent + 1)}
                    className="w-6 h-6 rounded-md bg-dark-800 text-dark-400 hover:text-vibe-400 flex items-center justify-center"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-dark-400">Tip ({tipPercent}%)</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTipPercent(Math.max(0, tipPercent - 5))}
                    className="w-6 h-6 rounded-md bg-dark-800 text-dark-400 hover:text-vibe-400 flex items-center justify-center"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-dark-300 font-medium w-16 text-right">
                    {formatCurrency(tipAmount)}
                  </span>
                  <button
                    onClick={() => setTipPercent(tipPercent + 5)}
                    className="w-6 h-6 rounded-md bg-dark-800 text-dark-400 hover:text-vibe-400 flex items-center justify-center"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/5">
                <span className="text-white">Total</span>
                <span className="gradient-text balance-display">{formatCurrency(total)}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Per-person breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="p-6">
            <h2 className="text-lg font-bold text-white mb-4">Each Person Owes</h2>
            <div className="space-y-3">
              {allIds.map((id) => (
                <div key={id} className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full bg-gradient-to-r ${getColorForId(id)} flex items-center justify-center text-sm font-bold text-white`}
                    >
                      {getAvatarForId(id)}
                    </div>
                    <span className="text-sm font-medium text-white">{getNameForId(id)}</span>
                  </div>
                  <span className="text-lg font-bold gradient-text balance-display">
                    {formatCurrency(splits[id] || 0)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Settle Up */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <Button
            size="xl"
            className="w-full"
            onClick={() => setShowSettlement(true)}
          >
            <Split className="w-5 h-5" />
            Settle Up
          </Button>
        </motion.div>

        {/* Settlement Modal */}
        <AnimatePresence>
          {showSettlement && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
              onClick={() => {
                if (settled) {
                  setShowSettlement(false);
                  setSettled(false);
                }
              }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md glass-strong rounded-2xl p-6"
              >
                {settled ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-vibe-500/20 flex items-center justify-center">
                      <PartyPopper className="w-10 h-10 text-vibe-400" />
                    </div>
                    <h3 className="text-2xl font-black gradient-text mb-2">All Settled!</h3>
                    <p className="text-sm text-dark-400 mb-6">
                      Everyone knows what they owe. Payments will be processed instantly.
                    </p>
                    <Button onClick={() => { setShowSettlement(false); setSettled(false); }}>
                      Done
                    </Button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-white mb-4 text-center">
                      Settlement Plan
                    </h3>
                    <div className="space-y-3 mb-6">
                      {settlements.map((s, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.15 }}
                          className="flex items-center justify-between p-3 rounded-xl glass"
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-full bg-gradient-to-r ${getColorForId(s.from)} flex items-center justify-center text-xs font-bold text-white`}
                            >
                              {getAvatarForId(s.from)}
                            </div>
                            <div className="text-xs text-dark-400">
                              <span className="text-white font-medium">{getNameForId(s.from)}</span>
                              <ArrowRight className="w-3 h-3 inline mx-1" />
                              <span className="text-vibe-400 font-medium">{getNameForId(s.to)}</span>
                            </div>
                          </div>
                          <span className="text-sm font-bold gradient-text balance-display">
                            {formatCurrency(s.amount)}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                    <Button
                      size="lg"
                      className="w-full"
                      onClick={() => setSettled(true)}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Confirm Settlement
                    </Button>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recent Splits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-dark-400" />
              Recent Splits
            </h2>
            <div className="space-y-2">
              {recentSplits.map((split) => (
                <div
                  key={split.id}
                  className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{split.emoji}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{split.name}</p>
                      <p className="text-xs text-dark-500">
                        {split.people} people &middot; {split.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white balance-display">
                      {formatCurrency(split.total)}
                    </p>
                    <span
                      className={cn(
                        "text-[10px] font-medium",
                        split.settled ? "text-vibe-400" : "text-yellow-400"
                      )}
                    >
                      {split.settled ? "Settled" : "Pending"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
