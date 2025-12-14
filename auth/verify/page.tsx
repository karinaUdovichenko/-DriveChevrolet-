"use client";

import { useState } from "react";

export default function VerifyPage() {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = new FormData(e.currentTarget).get("code");
    if (!code) return;
    setStatus("Код принят! Аккаунт подтверждён. Теперь можно войти.");
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Подтверждение</h1>
      <form onSubmit={onSubmit} className="max-w-md space-y-4 rounded-xl border p-6 dark:border-white/10">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Введите код из СМС или письма.
        </p>
        <input
          name="code"
          placeholder="Код подтверждения"
          className="w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
        />
        <button className="inline-flex items-center justify-center rounded-md bg-yellow-500 px-4 py-2 font-semibold text-black shadow hover:bg-yellow-400">
          Подтвердить
        </button>
        {status && <p className="text-sm text-green-700 dark:text-green-400">{status}</p>}
      </form>
    </section>
  );
}


