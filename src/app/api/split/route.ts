import { NextResponse } from "next/server";

interface SplitItem {
  name: string;
  price: number;
  assignedTo: string[];
}

interface SplitResult {
  person: string;
  items: string[];
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
}

interface RecentSplit {
  id: string;
  name: string;
  total: number;
  people: number;
  date: string;
  settled: boolean;
  emoji: string;
}

const recentSplits: RecentSplit[] = [
  {
    id: "split_001",
    name: "Dinner at Mamak Corner",
    total: 87.5,
    people: 4,
    date: new Date(Date.now() - 7200000).toISOString(),
    settled: true,
    emoji: "🍜",
  },
  {
    id: "split_002",
    name: "Grab ride to Bondi Beach",
    total: 32.0,
    people: 3,
    date: new Date(Date.now() - 86400000).toISOString(),
    settled: false,
    emoji: "🚗",
  },
  {
    id: "split_003",
    name: "Movie tickets at Hoyts",
    total: 56.0,
    people: 2,
    date: new Date(Date.now() - 259200000).toISOString(),
    settled: true,
    emoji: "🎬",
  },
  {
    id: "split_004",
    name: "Warung Padang lunch",
    total: 45.0,
    people: 5,
    date: new Date(Date.now() - 432000000).toISOString(),
    settled: true,
    emoji: "🍛",
  },
  {
    id: "split_005",
    name: "Airbnb for weekend trip",
    total: 320.0,
    people: 6,
    date: new Date(Date.now() - 604800000).toISOString(),
    settled: true,
    emoji: "🏠",
  },
];

export async function GET() {
  return NextResponse.json({
    splits: recentSplits,
    total: recentSplits.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      items,
      participants,
      taxPercent = 10,
      tipPercent = 0,
    } = body as {
      items: SplitItem[];
      participants: string[];
      taxPercent?: number;
      tipPercent?: number;
    };

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Missing required field: items (array of bill items)" },
        { status: 400 }
      );
    }

    if (!participants || !Array.isArray(participants) || participants.length === 0) {
      return NextResponse.json(
        { error: "Missing required field: participants (array of names)" },
        { status: 400 }
      );
    }

    const results: Record<string, SplitResult> = {};
    for (const person of participants) {
      results[person] = { person, items: [], subtotal: 0, tax: 0, tip: 0, total: 0 };
    }

    for (const item of items) {
      const validAssignees = item.assignedTo.filter((p) => participants.includes(p));
      if (validAssignees.length === 0) continue;

      const sharePerPerson = item.price / validAssignees.length;
      for (const person of validAssignees) {
        if (results[person]) {
          results[person].items.push(item.name);
          results[person].subtotal += sharePerPerson;
        }
      }
    }

    const totalSubtotal = Object.values(results).reduce((sum, r) => sum + r.subtotal, 0);

    for (const person of Object.keys(results)) {
      results[person].tax = results[person].subtotal * (taxPercent / 100);
      results[person].tip = results[person].subtotal * (tipPercent / 100);
      results[person].total = results[person].subtotal + results[person].tax + results[person].tip;
    }

    const grandTotal = totalSubtotal + totalSubtotal * (taxPercent / 100) + totalSubtotal * (tipPercent / 100);

    return NextResponse.json(
      {
        splits: results,
        grandTotal,
        subtotal: totalSubtotal,
        tax: totalSubtotal * (taxPercent / 100),
        tip: totalSubtotal * (tipPercent / 100),
        participantCount: participants.length,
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
