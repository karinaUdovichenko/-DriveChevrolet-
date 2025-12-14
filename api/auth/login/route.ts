import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type User = { id: string; name: string; username: string; email?: string; phone?: string; role: "ADMIN" | "CLIENT"; password: string };
const FILE = "users";

export async function POST(req: NextRequest) {
  const { id, password } = (await req.json()) as { id: string; password: string };
  if (!id || !password) return NextResponse.json({ error: "id, password required" }, { status: 400 });
  const users = await readJson<User[]>(FILE, []);
  let user = users.find((u) => u.username === id || u.email === id || u.phone === id);
  if (!user && id === "admin" && password === "admin") {
    user = { id: crypto.randomUUID(), name: "Администратор", username: "admin", role: "ADMIN", password: "admin" } as User;
    users.push(user);
    await writeJson(FILE, users);
  }
  if (!user || user.password !== password) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true, user: { name: user.name, role: user.role } });
  res.cookies.set("role", user.role, { path: "/" });
  res.cookies.set("username", user.username, { path: "/" });
  return res;
}


