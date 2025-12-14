"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      setError("Не удалось зарегистрировать. Возможно, пользователь уже существует.");
      return;
    }
    window.location.href = "/auth/verify";
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Регистрация</h1>
      <form onSubmit={onSubmit} className="grid max-w-xl gap-4 rounded-xl border p-6 dark:border-white/10">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium">ФИО</label>
          <input name="name" className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium">Телефон</label>
          <input name="phone" className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium">Почта</label>
          <input type="email" name="email" className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium">Придумайте логин</label>
          <input name="username" className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium">Придумайте пароль</label>
          <input type="password" name="password" className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent" />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="inline-flex items-center justify-center rounded-md bg-yellow-500 px-4 py-2 font-semibold text-black shadow hover:bg-yellow-400">Зарегистрироваться</button>
        <p className="text-sm text-gray-600 dark:text-gray-300">Уже есть аккаунт? <Link href="/auth/login" className="underline">Войти</Link></p>
      </form>
    </section>
  );
}


