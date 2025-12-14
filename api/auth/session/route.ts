import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { readJson } from "@/lib/fileDb";

type Role = "ADMIN" | "CLIENT";
type User = { id: string; name: string; username: string; email?: string; phone?: string; role: Role; password: string };

export async function GET() {
  const cookieStore = await cookies();
  const username = cookieStore.get("username")?.value;
  const roleCookie = cookieStore.get("role")?.value as Role | undefined;

  if (!username) {
    return NextResponse.json({ user: null });
  }

  const users = await readJson<User[]>("users", []);
  const user = users.find((item) => item.username === username || item.email === username || item.phone === username);

  if (!user) {
    return NextResponse.json({
      user: {
        username,
        role: roleCookie || "CLIENT",
      },
    });
  }

  return NextResponse.json({
    user: {
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
  });
}

