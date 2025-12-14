"use client";

import { FormEvent, useEffect, useState } from "react";

type Review = { id: string; name: string; text: string; rating?: number; createdAt: string };

export default function AdminReviews() {
  const [list, setList] = useState<Review[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setError(null);
    const res = await fetch("/api/reviews", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Не удалось загрузить отзывы");
    }
    setList(await res.json());
  }

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : "Не удалось загрузить отзывы"));
  }, []);

  async function onCreateSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        text: form.get("text"),
        rating: Number(form.get("rating")) || undefined,
      }),
    });
    if (!res.ok) {
      alert("Ошибка сохранения");
      return;
    }
    e.currentTarget.reset();
    await load().catch((err) => setError(err instanceof Error ? err.message : "Не удалось загрузить отзывы"));
  }

  function beginEdit(item: Review) {
    setEditingId(item.id);
    setName(item.name);
    setText(item.text);
    setRating(item.rating ? String(item.rating) : "");
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setText("");
    setRating("");
    setSaving(false);
  }

  async function submitEdit(closeAfter: boolean) {
    if (!editingId) return;
    setSaving(true);
    const res = await fetch(`/api/reviews/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        text,
        rating: rating ? Number(rating) : undefined,
      }),
    });
    if (!res.ok) {
      alert("Не удалось обновить отзыв");
      setSaving(false);
      return;
    }
    await load().catch((err) => setError(err instanceof Error ? err.message : "Не удалось загрузить отзывы"));
    if (closeAfter) {
      cancelEdit();
    } else {
      setSaving(false);
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Удалить отзыв?")) return;
    const res = await fetch(`/api/reviews/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) {
      let message = "Ошибка удаления";
      try {
        const data = await res.json();
        if (data?.error) message = data.error;
      } catch {}
      alert(message);
      return;
    }
    await load().catch((err) => setError(err instanceof Error ? err.message : "Не удалось загрузить отзывы"));
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Отзывы — управление</h1>
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <form onSubmit={onCreateSubmit} className="grid gap-3 rounded-xl border p-4 dark:border-white/10 md:grid-cols-6">
        <input
          name="name"
          placeholder="Имя"
          className="md:col-span-2 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
        />
        <input
          name="rating"
          type="number"
          placeholder="Оценка (1-5)"
          className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
        />
        <input
          name="text"
          placeholder="Текст отзыва"
          className="md:col-span-3 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
        />
        <button className="md:col-span-6 inline-flex items-center justify-center rounded-md bg-yellow-500 px-4 py-2 font-semibold text-black shadow hover:bg-yellow-400">
          Отправить
        </button>
      </form>
      <ul className="mt-6 space-y-3">
        {list.map((item) => {
          const isEditing = editingId === item.id;
          return (
            <li key={item.id} className="rounded-xl border p-4 dark:border-white/10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  {isEditing ? (
                    <>
                      <div className="grid gap-2 md:grid-cols-2">
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                        />
                        <input
                          value={rating}
                          onChange={(e) => setRating(e.target.value)}
                          type="number"
                          className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                          placeholder="Оценка"
                        />
                      </div>
                      <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                        rows={3}
                      />
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="text-base font-semibold">{item.name}</div>
                        {item.rating && (
                          <span className="inline-flex items-center rounded-full bg-yellow-500/20 px-2 py-0.5 text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                            {item.rating} из 5
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">{item.text}</div>
                    </>
                  )}
                </div>
                <div className="flex flex-shrink-0 flex-col gap-2">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={() => submitEdit(false)}
                        disabled={saving}
                        className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/10"
                      >
                        {saving ? "..." : "Сохранить"}
                      </button>
                      <button
                        type="button"
                        onClick={() => submitEdit(true)}
                        disabled={saving}
                        className="rounded-md border px-3 py-1 text-sm hover:bg-yellow-100 disabled:opacity-50 dark:border-white/20 dark:hover:bg-yellow-500/20"
                      >
                        Отправить
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
                      >
                        Отмена
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => beginEdit(item)}
                        className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
                      >
                        Редактировать
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
                      >
                        Удалить
                      </button>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
