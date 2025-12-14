import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type Booking = {
  id: string;
  name: string;
  phone: string;
  email: string;
  model: string;
  date: string;
  time: string;
  status: "new" | "confirmed" | "cancelled";
  createdAt: string;
};

const FILE = "bookings";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = (await req.json()) as Partial<Booking>;
  const list = await readJson<Booking[]>(FILE, []);
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const prev = list[idx];
  const next: Booking = { ...prev, ...body } as Booking;
  list[idx] = next;
  await writeJson(FILE, list);
  return NextResponse.json(next);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const list = await readJson<Booking[]>(FILE, []);
  const next = list.filter((r) => r.id !== id);
  if (next.length === list.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await writeJson(FILE, next);
  return NextResponse.json({ ok: true });
}


