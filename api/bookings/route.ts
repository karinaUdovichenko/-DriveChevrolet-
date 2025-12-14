import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type Booking = {
  id: string;
  name: string;
  phone: string;
  email: string;
  model: string;
  date: string; // ISO date
  time: string; // HH:mm
  status: "new" | "confirmed" | "cancelled";
  createdAt: string;
};

const FILE = "bookings";

export async function GET() {
  const list = await readJson<Booking[]>(FILE, []);
  return NextResponse.json(list);
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<Booking>;
  const required = ["name", "phone", "email", "model", "date", "time"] as const;
  for (const k of required) {
    if (!body[k]) return NextResponse.json({ error: `${k} required` }, { status: 400 });
  }
  const list = await readJson<Booking[]>(FILE, []);
  const item: Booking = {
    id: crypto.randomUUID(),
    name: String(body.name),
    phone: String(body.phone),
    email: String(body.email),
    model: String(body.model),
    date: String(body.date),
    time: String(body.time),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  list.unshift(item);
  await writeJson(FILE, list);
  return NextResponse.json(item, { status: 201 });
}


