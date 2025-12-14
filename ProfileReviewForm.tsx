"use client";

import { useState } from "react";

type Props = {
  defaultName: string;
};

export default function ProfileReviewForm({ defaultName }: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const name = (form.get("name") ?? "").toString().trim();
    const ratingValue = form.get("rating")?.toString().trim();
    const rating = ratingValue ? Number(ratingValue) : undefined;
    const text = (form.get("text") ?? "").toString().trim();
    if (!name || !text) {
      setStatus("Заполните имя и отзыв.");
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          text,
          rating: Number.isFinite(rating) ? rating : undefined,
        }),
      });
      if (!res.ok) {
        throw new Error("Failed");
      }
      formEl.reset();
      setStatus("Спасибо! Отзыв отправлен на модерацию.");
    } catch {
      setStatus("Не удалось отправить отзыв. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          Имя
        </label>
        <input
          name="name"
          defaultValue={defaultName}
          className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          Оценка (1-5)
        </label>
        <input
          name="rating"
          type="number"
          min={1}
          max={5}
          className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
          placeholder="Например, 5"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          Отзыв
        </label>
        <textarea
          name="text"
          rows={4}
          className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
          placeholder="Поделитесь впечатлениями о салоне, сервисе или выбранной модели."
          required
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center rounded-md bg-yellow-500 px-4 py-2 text-sm font-semibold text-black shadow transition hover:bg-yellow-400 disabled:opacity-60"
      >
        {loading ? "Отправка..." : "Отправить отзыв"}
      </button>
      {status && <p className="text-sm text-gray-700 dark:text-gray-300">{status}</p>}
    </form>
  );
}

