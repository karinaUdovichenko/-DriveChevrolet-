"use client";

import { useState } from "react";

export default function TestDrivePage() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const name = form.get("name")?.toString() ?? "клиент";
      setStatus(`Заявка отправлена! Спасибо, ${name}. Мы свяжемся с вами.`);
      formEl.reset();
    } else {
      setStatus("Не удалось отправить заявку. Попробуйте позже.");
    }
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Запись на тест-драйв</h1>
      <form onSubmit={onSubmit} className="grid max-w-2xl gap-4 rounded-xl border p-6 dark:border-white/10">
        <div>
          <label className="block text-sm font-medium">ФИО</label>
          <input
            required
            name="name"
            className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Телефон</label>
            <input
              required
              name="phone"
              type="tel"
              className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Почта</label>
            <input
              required
              name="email"
              type="email"
              className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Модель</label>
          <select
            required
            name="model"
            className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
          >
            <option value="">— выберите —</option>
            <option value="Tahoe">Chevrolet Tahoe</option>
            <option value="Malibu">Chevrolet Malibu</option>
            <option value="Equinox">Chevrolet Equinox</option>
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Дата</label>
            <input
              required
              name="date"
              type="date"
              className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Время</label>
            <input
              required
              name="time"
              type="time"
              className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            />
          </div>
        </div>
        <button className="mt-2 inline-flex items-center justify-center rounded-md bg-yellow-500 px-4 py-2 font-semibold text-black shadow hover:bg-yellow-400">
          Записаться
        </button>
        {status && (
          <p className="text-sm text-green-700 dark:text-green-400">{status}</p>
        )}
      </form>
    </section>
  );
}


