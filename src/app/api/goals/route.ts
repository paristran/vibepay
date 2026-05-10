import { NextResponse } from "next/server";

interface SavingsGoal {
  id: string;
  name: string;
  emoji: string;
  current: number;
  target: number;
  deadline: string;
  streak: number;
  milestones: number[];
  createdAt: string;
}

const mockGoals: SavingsGoal[] = [
  {
    id: "goal_001",
    name: "Bali Trip",
    emoji: "🏝️",
    current: 1250,
    target: 3000,
    deadline: "2026-12-31",
    streak: 14,
    milestones: [500, 1000, 1500, 2000, 2500, 3000],
    createdAt: "2026-01-15T00:00:00Z",
  },
  {
    id: "goal_002",
    name: "New MacBook Pro",
    emoji: "💻",
    current: 890,
    target: 2500,
    deadline: "2027-03-31",
    streak: 7,
    milestones: [500, 1000, 1500, 2000, 2500],
    createdAt: "2026-02-01T00:00:00Z",
  },
  {
    id: "goal_003",
    name: "Emergency Fund",
    emoji: "🏦",
    current: 2100,
    target: 5000,
    deadline: "2027-06-30",
    streak: 21,
    milestones: [1000, 2000, 3000, 4000, 5000],
    createdAt: "2025-11-01T00:00:00Z",
  },
  {
    id: "goal_004",
    name: "Festival Tickets",
    emoji: "🎵",
    current: 320,
    target: 800,
    deadline: "2026-08-15",
    streak: 5,
    milestones: [200, 400, 600, 800],
    createdAt: "2026-03-01T00:00:00Z",
  },
  {
    id: "goal_005",
    name: "New Sneakers",
    emoji: "👟",
    current: 180,
    target: 250,
    deadline: "2026-07-01",
    streak: 3,
    milestones: [100, 200, 250],
    createdAt: "2026-04-01T00:00:00Z",
  },
];

export async function GET() {
  const totalSaved = mockGoals.reduce((sum, g) => sum + g.current, 0);
  const totalTarget = mockGoals.reduce((sum, g) => sum + g.target, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  return NextResponse.json({
    goals: mockGoals,
    summary: {
      totalGoals: mockGoals.length,
      totalSaved,
      totalTarget,
      overallProgress: Math.round(overallProgress * 10) / 10,
      completedGoals: mockGoals.filter((g) => g.current >= g.target).length,
      longestStreak: Math.max(...mockGoals.map((g) => g.streak)),
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, emoji, target, deadline } = body as {
      name: string;
      emoji: string;
      target: number;
      deadline: string;
    };

    if (!name || !target || !deadline) {
      return NextResponse.json(
        { error: "Missing required fields: name, target, deadline" },
        { status: 400 }
      );
    }

    if (target <= 0) {
      return NextResponse.json(
        { error: "Target must be greater than 0" },
        { status: 400 }
      );
    }

    const newGoal: SavingsGoal = {
      id: `goal_${Date.now()}`,
      name,
      emoji: emoji || "🎯",
      current: 0,
      target,
      deadline,
      streak: 0,
      milestones: [
        Math.round(target * 0.25),
        Math.round(target * 0.5),
        Math.round(target * 0.75),
        target,
      ],
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        goal: newGoal,
        message: "Savings goal created successfully",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
