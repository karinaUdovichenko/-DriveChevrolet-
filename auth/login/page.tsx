"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const id = String(form.get("id") || "").trim();
    const password = String(form.get("password") || "").trim();
    if (!id || !password) {
      setError("Проверьте введённые данные и попробуйте снова.");
      return;
    }
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, password }),
    });
    if (!res.ok) {
      setError("Неверные данные. Повторите попытку.");
      return;
    }
    const { user } = await res.json();
    window.location.href = user?.role === "ADMIN" ? "/admin" : "/";
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Вход</h1>
      <form onSubmit={onSubmit} className="max-w-md space-y-4 rounded-xl border p-6 dark:border-white/10">
        <div>
          <label className="block text-sm font-medium">Имя пользователя / телефон / почта</label>
          <input
            name="id"
            className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Пароль</label>
          <input
            type="password"
            name="password"
            className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="inline-flex items-center justify-center rounded-md bg-yellow-500 px-4 py-2 font-semibold text-black shadow hover:bg-yellow-400">
          Войти
        </button>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Нет аккаунта? <Link href="/auth/register" className="underline">Зарегистрироваться</Link>
        </p>
      </form>
    </section>
  );
}


