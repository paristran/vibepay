import { NextResponse } from "next/server";

interface Transaction {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  icon: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "tx_001",
    name: "Maroufla Cafe",
    category: "Food & Drinks",
    amount: -8.5,
    date: new Date(Date.now() - 1800000).toISOString(),
    icon: "coffee",
  },
  {
    id: "tx_002",
    name: "Grab Ride to Uni",
    category: "Transport",
    amount: -14.3,
    date: new Date(Date.now() - 7200000).toISOString(),
    icon: "car",
  },
  {
    id: "tx_003",
    name: "Josh paid you back",
    category: "Bill Split",
    amount: 45.0,
    date: new Date(Date.now() - 18000000).toISOString(),
    icon: "transfer",
  },
  {
    id: "tx_004",
    name: "Warung Padang Sederhana",
    category: "Food & Drinks",
    amount: -12.0,
    date: new Date(Date.now() - 28800000).toISOString(),
    icon: "utensils",
  },
  {
    id: "tx_005",
    name: "Netflix Subscription",
    category: "Entertainment",
    amount: -22.99,
    date: new Date(Date.now() - 86400000).toISOString(),
    icon: "gamepad",
  },
  {
    id: "tx_006",
    name: "Rent Payment",
    category: "Bills",
    amount: -450.0,
    date: new Date(Date.now() - 172800000).toISOString(),
    icon: "home",
  },
  {
    id: "tx_007",
    name: "Cotton On Mega Sale",
    category: "Shopping",
    amount: -67.5,
    date: new Date(Date.now() - 259200000).toISOString(),
    icon: "shopping",
  },
  {
    id: "tx_008",
    name: "Pho 2000 HCMC",
    category: "Food & Drinks",
    amount: -6.5,
    date: new Date(Date.now() - 345600000).toISOString(),
    icon: "utensils",
  },
  {
    id: "tx_009",
    name: "Jollibee Family Meal",
    category: "Food & Drinks",
    amount: -15.0,
    date: new Date(Date.now() - 432000000).toISOString(),
    icon: "utensils",
  },
  {
    id: "tx_010",
    name: "Salary Deposit",
    category: "Income",
    amount: 1250.0,
    date: new Date(Date.now() - 604800000).toISOString(),
    icon: "wallet",
  },
];

export async function GET() {
  return NextResponse.json({
    transactions: mockTransactions,
    total: mockTransactions.length,
    balance: 4285.5,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, category, amount } = body as {
      name: string;
      category: string;
      amount: number;
    };

    if (!name || !category || amount === undefined) {
      return NextResponse.json(
        { error: "Missing required fields: name, category, amount" },
        { status: 400 }
      );
    }

    const newTransaction: Transaction = {
      id: `tx_${Date.now()}`,
      name,
      category,
      amount: -Math.abs(amount),
      date: new Date().toISOString(),
      icon: "plus",
    };

    return NextResponse.json(
      {
        transaction: newTransaction,
        message: "Expense added successfully",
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
