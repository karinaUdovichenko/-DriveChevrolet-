"use client";

import { useEffect, useState } from "react";

type Booking = {
  id: string;
  name: string;
  phone: string;
  email: string;
  model: string;
  date: string;
  time: string;
  status: "new" | "confirmed" | "cancelled";
  createdAt: string;
};

export default function AdminBookings() {
  const [list, setList] = useState<Booking[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setError(null);
    const res = await fetch("/api/bookings", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Не удалось загрузить заявки");
    }
    setList(await res.json());
  }

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"));
  }, []);

  async function update(id: string, status: Booking["status"]) {
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      alert("Ошибка обновления");
      return;
    }
    await load().catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"));
  }

  async function remove(id: string) {
    if (!confirm("Удалить заявку?")) return;
    const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
    if (!res.ok) {
      alert("Ошибка удаления");
      return;
    }
    await load().catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"));
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Заявки на тест-драйв</h1>
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse text-sm">
          <thead>
            <tr className="border-b dark:border-white/10">
              <th className="py-2 text-left">Клиент</th>
              <th className="text-left">Контакты</th>
              <th className="text-left">Модель</th>
              <th className="text-left">Дата/Время</th>
              <th className="text-left">Статус</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.map((b) => (
              <tr key={b.id} className="border-b last:border-0 dark:border-white/10">
                <td className="py-2">{b.name}</td>
                <td>
                  <div>{b.phone}</div>
                  <div className="text-gray-600 dark:text-gray-300">{b.email}</div>
                </td>
                <td>{b.model}</td>
                <td>
                  {b.date} {b.time}
                </td>
                <td>{b.status}</td>
                <td className="space-x-2 text-right">
                  <button type="button" onClick={() => update(b.id, "confirmed")} className="rounded-md border px-2 py-1 hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10">Подтвердить</button>
                  <button type="button" onClick={() => update(b.id, "cancelled")} className="rounded-md border px-2 py-1 hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10">Отклонить</button>
                  <button type="button" onClick={() => remove(b.id)} className="rounded-md border px-2 py-1 hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10">Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}


