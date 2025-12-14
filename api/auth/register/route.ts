import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type User = { id: string; name: string; username: string; email?: string; phone?: string; role: "ADMIN" | "CLIENT"; password: string };
const FILE = "users";

export async function POST(req: NextRequest) {
  const { name, phone, email, username, password } = (await req.json()) as Partial<User>;
  if (!name || !phone || !email || !username || !password) {
    return NextResponse.json({ error: "all fields required" }, { status: 400 });
  }
  const users = await readJson<User[]>(FILE, []);
  if (users.some((u) => u.username === username || u.email === email || u.phone === phone)) {
    return NextResponse.json({ error: "User already exists" }, { status: 409 });
  }
  const user: User = {
    id: crypto.randomUUID(),
    name,
    username,
    email,
    phone,
    role: "CLIENT",
    password,
  } as User;
  users.push(user);
  await writeJson(FILE, users);
  return NextResponse.json({ ok: true });
}


