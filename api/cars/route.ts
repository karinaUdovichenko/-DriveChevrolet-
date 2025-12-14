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

export async function GET() {
  const data = await readJson<Car[]>(FILE, []);
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<Car>;
  if (!body.name || !body.year || !body.price) {
    return NextResponse.json({ error: "name, year, price are required" }, { status: 400 });
  }
  const all = await readJson<Car[]>(FILE, []);
  const car: Car = {
    id: crypto.randomUUID(),
    name: String(body.name),
    year: Number(body.year),
    price: Number(body.price),
    body: body.body,
    power: body.power ? Number(body.power) : undefined,
    image: body.image,
    description: body.description,
    mileage: body.mileage ? Number(body.mileage) : undefined,
    engineVolume: body.engineVolume ? Number(body.engineVolume) : undefined,
    engine: body.engine,
    transmission: body.transmission,
    drive: body.drive,
    fuel: body.fuel,
    acceleration: body.acceleration,
    owners: body.owners,
    tax: body.tax,
    condition: body.condition,
    pts: body.pts,
    customs: body.customs,
    equipment: body.equipment,
    color: body.color,
    gallery: body.gallery ? [...body.gallery] : undefined,
    features: body.features ? [...body.features] : undefined,
  };
  all.push(car);
  await writeJson(FILE, all);
  return NextResponse.json(car, { status: 201 });
}


