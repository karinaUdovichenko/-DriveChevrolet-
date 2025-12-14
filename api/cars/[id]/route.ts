import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type Car = {
  id: string;
  name: string;
  year: number;
  price: number;
  body?: string;
  power?: number;
  image?: string;
  description?: string;
  mileage?: number;
  engineVolume?: number;
  engine?: string;
  transmission?: string;
  drive?: string;
  fuel?: string;
  acceleration?: string;
  owners?: string;
  tax?: string;
  condition?: string;
  pts?: string;
  customs?: string;
  equipment?: string;
  color?: string;
  gallery?: string[];
  features?: string[];
};

const FILE = "cars";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const all = await readJson<Car[]>(FILE, []);
  const car = all.find((c) => c.id === id);
  if (!car) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(car);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = (await req.json()) as Partial<Car>;
  const all = await readJson<Car[]>(FILE, []);
  const idx = all.findIndex((c) => c.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const prev = all[idx];
  const next: Car = {
    ...prev,
    ...body,
    year: body.year !== undefined ? Number(body.year) : prev.year,
    price: body.price !== undefined ? Number(body.price) : prev.price,
    power: body.power !== undefined ? Number(body.power) : prev.power,
    mileage: body.mileage !== undefined ? Number(body.mileage) : prev.mileage,
    engineVolume: body.engineVolume !== undefined ? Number(body.engineVolume) : prev.engineVolume,
    gallery: body.gallery ? [...body.gallery] : prev.gallery,
    features: body.features ? [...body.features] : prev.features,
  } as Car;
  all[idx] = next;
  await writeJson(FILE, all);
  return NextResponse.json(next);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const all = await readJson<Car[]>(FILE, []);
  const next = all.filter((c) => c.id !== id);
  if (next.length === all.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await writeJson(FILE, next);
  return NextResponse.json({ ok: true });
}


