"use client";

import { FormEvent, useEffect, useState } from "react";

type Faq = { id: string; question: string; answer: string; order?: number; published?: boolean };

export default function AdminFaq() {
  const [list, setList] = useState<Faq[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setError(null);
    const res = await fetch("/api/faq", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Не удалось загрузить FAQ");
    }
    setList(await res.json());
  }

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"));
  }, []);

  async function onCreateSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/faq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: form.get("q"), answer: form.get("a") }),
    });
    if (!res.ok) {
      alert("Ошибка сохранения");
      return;
    }
    e.currentTarget.reset();
    await load().catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"));
  }

  function beginEdit(item: Faq) {
    setEditingId(item.id);
    setQuestion(item.question);
    setAnswer(item.answer);
  }

  function cancelEdit() {
    setEditingId(null);
    setQuestion("");
    setAnswer("");
    setSaving(false);
  }

  async function submitEdit(closeAfter: boolean) {
    if (!editingId) return;
    setSaving(true);
    const res = await fetch(`/api/faq/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, answer }),
    });
    if (!res.ok) {
      alert("Не удалось обновить ответ");
      setSaving(false);
      return;
    }
    await load().catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"));
    if (closeAfter) {
      cancelEdit();
    } else {
      setSaving(false);
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Удалить вопрос?")) return;
    const res = await fetch(`/api/faq/${id}`, { method: "DELETE" });
    if (!res.ok) return alert("Ошибка удаления");
    await load().catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"));
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">FAQ — управление</h1>
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <form onSubmit={onCreateSubmit} className="grid gap-3 rounded-xl border p-4 dark:border-white/10 md:grid-cols-6">
        <input
          name="q"
          placeholder="Вопрос"
          className="md:col-span-3 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
        />
        <input
          name="a"
          placeholder="Ответ"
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
                      <input
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        className="w-full rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                      />
                      <textarea
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        className="w-full rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                        rows={3}
                      />
                    </>
                  ) : (
                    <>
                      <div className="font-semibold">{item.question}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">{item.answer}</div>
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
