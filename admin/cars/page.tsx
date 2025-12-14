"use client";

import { FormEvent, Fragment, useEffect, useMemo, useState } from "react";

type Car = {
  id: string;
  name: string;
  year: number;
  price: number;
  body?: string;
  power?: number;
  image?: string;
  description?: string;
  mileage?: number;
  engineVolume?: number;
  engine?: string;
  transmission?: string;
  drive?: string;
  fuel?: string;
  acceleration?: string;
  gallery?: string[];
  features?: string[];
  owners?: string;
  tax?: string;
  condition?: string;
  pts?: string;
  customs?: string;
  equipment?: string;
  color?: string;
};

type EditForm = {
  name: string;
  year: string;
  price: string;
  body: string;
  power: string;
  image: string;
  description: string;
  engine: string;
  transmission: string;
  drive: string;
  fuel: string;
  acceleration: string;
  mileage: string;
  engineVolume: string;
  galleryText: string;
  featuresText: string;
  owners: string;
  tax: string;
  condition: string;
  pts: string;
  customs: string;
  equipment: string;
  color: string;
};

function createFormFromCar(car: Car): EditForm {
  return {
    name: car.name ?? "",
    year: String(car.year ?? ""),
    price: String(car.price ?? ""),
    body: car.body ?? "",
    power: car.power ? String(car.power) : "",
    image: car.image ?? "",
    description: car.description ?? "",
    mileage: car.mileage ? String(car.mileage) : "",
    engineVolume: car.engineVolume ? String(car.engineVolume) : "",
    engine: car.engine ?? "",
    transmission: car.transmission ?? "",
    drive: car.drive ?? "",
    fuel: car.fuel ?? "",
    acceleration: car.acceleration ?? "",
    galleryText: car.gallery?.join(", ") ?? "",
    featuresText: car.features?.join("\n") ?? "",
    owners: car.owners ?? "",
    tax: car.tax ?? "",
    condition: car.condition ?? "",
    pts: car.pts ?? "",
    customs: car.customs ?? "",
    equipment: car.equipment ?? "",
    color: car.color ?? "",
  };
}

function mapFormToPayload(form: EditForm) {
  const gallery = form.galleryText
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const features = form.featuresText
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  return {
    name: form.name.trim(),
    year: form.year ? Number(form.year) : undefined,
    price: form.price ? Number(form.price) : undefined,
    body: form.body.trim() || undefined,
    power: form.power ? Number(form.power) : undefined,
    image: form.image.trim() || undefined,
    description: form.description.trim() || undefined,
    mileage: form.mileage ? Number(form.mileage) : undefined,
    engineVolume: form.engineVolume ? Number(form.engineVolume) : undefined,
    engine: form.engine.trim() || undefined,
    transmission: form.transmission.trim() || undefined,
    drive: form.drive.trim() || undefined,
    fuel: form.fuel.trim() || undefined,
    acceleration: form.acceleration.trim() || undefined,
    owners: form.owners.trim() || undefined,
    tax: form.tax.trim() || undefined,
    condition: form.condition.trim() || undefined,
    pts: form.pts.trim() || undefined,
    customs: form.customs.trim() || undefined,
    equipment: form.equipment.trim() || undefined,
    color: form.color.trim() || undefined,
    gallery: gallery.length ? gallery : [],
    features: features.length ? features : [],
  };
}

export default function AdminCars() {
  const [list, setList] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<EditForm | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cars");
      if (!res.ok) throw new Error("Не удалось получить список");
      const data = (await res.json()) as Car[];
      setList(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Неизвестная ошибка");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load().catch((e) => setError(String(e)));
  }, []);

  async function onCreate(formData: FormData) {
    const features = String(formData.get("features") || "")
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
    const gallery = String(formData.get("gallery") || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const res = await fetch("/api/cars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        year: Number(formData.get("year")),
        price: Number(formData.get("price")),
        body: formData.get("body") || undefined,
        power: formData.get("power") ? Number(formData.get("power")) : undefined,
        mileage: formData.get("mileage") ? Number(formData.get("mileage")) : undefined,
        image: formData.get("image") || undefined,
        description: formData.get("description") || undefined,
        engine: formData.get("engine") || undefined,
        engineVolume: formData.get("engineVolume") ? Number(formData.get("engineVolume")) : undefined,
        transmission: formData.get("transmission") || undefined,
        drive: formData.get("drive") || undefined,
        fuel: formData.get("fuel") || undefined,
        acceleration: formData.get("acceleration") || undefined,
        owners: formData.get("owners") || undefined,
        tax: formData.get("tax") || undefined,
        condition: formData.get("condition") || undefined,
        pts: formData.get("pts") || undefined,
        customs: formData.get("customs") || undefined,
        equipment: formData.get("equipment") || undefined,
        color: formData.get("color") || undefined,
        gallery: gallery.length ? gallery : undefined,
        features: features.length ? features : undefined,
      }),
    });
    if (!res.ok) {
      alert("Ошибка при создании");
      return;
    }
    await load().catch((err) => setError(err instanceof Error ? err.message : "Не удалось загрузить список"));
  }

  async function onDelete(id: string) {
    if (!confirm("Удалить модель?")) return;
    const res = await fetch(`/api/cars/${id}`, { method: "DELETE" });
    if (!res.ok) return alert("Ошибка удаления");
    await load().catch((err) => setError(err instanceof Error ? err.message : "Не удалось загрузить список"));
  }

  function startEdit(car: Car) {
    setEditingId(car.id);
    setForm(createFormFromCar(car));
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(null);
    setSaving(false);
  }

  async function submitEdit(closeAfter: boolean) {
    if (!editingId || !form) return;
    setSaving(true);
    const res = await fetch(`/api/cars/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapFormToPayload(form)),
    });
    if (!res.ok) {
      alert("Не удалось сохранить изменения");
      setSaving(false);
      return;
    }
    const updated = (await res.json()) as Car;
    await load().catch((err) => setError(err instanceof Error ? err.message : "Не удалось загрузить список"));
    if (closeAfter) {
      cancelEdit();
    } else {
      setForm(createFormFromCar(updated));
      setSaving(false);
    }
  }

  const editingCar = useMemo(
    () => (editingId ? list.find((item) => item.id === editingId) ?? null : null),
    [editingId, list],
  );

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Каталог — управление</h1>
      <CreateForm onSubmit={onCreate} />
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {loading ? (
        <p className="mt-6 text-sm text-gray-600">Загрузка...</p>
      ) : (
        <table className="mt-6 w-full table-auto border-collapse text-sm">
          <thead>
            <tr className="border-b dark:border-white/10">
              <th className="py-2 text-left">Название</th>
              <th className="text-left">Год</th>
              <th className="text-left">Цена</th>
              <th className="text-left">Кузов</th>
              <th className="text-left">Мощн.</th>
              <th className="text-left">Пробег</th>
              <th className="text-right pr-2">Действия</th>
            </tr>
          </thead>
          <tbody>
            {list.map((car) => {
              const isEditing = editingId === car.id;
              return (
                <Fragment key={car.id}>
                  <tr className="border-b last:border-0 dark:border-white/10">
                    <td className="py-2 font-medium">{car.name}</td>
                    <td>{car.year}</td>
                    <td>{car.price.toLocaleString("ru-RU")} ₽</td>
                    <td>{car.body || "—"}</td>
                    <td>{car.power || "—"}</td>
                    <td>{car.mileage ? `${car.mileage.toLocaleString("ru-RU")} км` : "—"}</td>
                    <td className="space-x-2 text-right">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => submitEdit(false)}
                            disabled={saving}
                            className="rounded-md border px-2 py-1 hover:bg-gray-50 disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/10"
                          >
                            {saving ? "Сохранение..." : "Сохранить"}
                          </button>
                          <button
                            type="button"
                            onClick={() => submitEdit(true)}
                            disabled={saving}
                            className="rounded-md border px-2 py-1 hover:bg-yellow-100 disabled:opacity-50 dark:border-white/20 dark:hover:bg-yellow-500/20"
                          >
                            Отправить
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="rounded-md border px-2 py-1 hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
                          >
                            Отмена
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => startEdit(car)}
                            className="rounded-md border px-2 py-1 hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
                          >
                            Редактировать
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(car.id)}
                            className="rounded-md border px-2 py-1 hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
                          >
                            Удалить
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                  {isEditing && form && (
                    <tr className="border-b last:border-0 dark:border-white/10">
                      <td colSpan={7} className="bg-gray-50 p-4 dark:bg-white/5">
                        <div className="grid gap-4 md:grid-cols-2">
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Название
                            <input
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Год
                            <input
                              type="number"
                              value={form.year}
                              onChange={(e) => setForm({ ...form, year: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Цена
                            <input
                              type="number"
                              value={form.price}
                              onChange={(e) => setForm({ ...form, price: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Мощность л.с.
                            <input
                              type="number"
                              value={form.power}
                              onChange={(e) => setForm({ ...form, power: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Пробег, км
                            <input
                              type="number"
                              value={form.mileage}
                              onChange={(e) => setForm({ ...form, mileage: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Кузов
                            <input
                              value={form.body}
                              onChange={(e) => setForm({ ...form, body: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Ссылка на изображение
                            <input
                              value={form.image}
                              onChange={(e) => setForm({ ...form, image: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="md:col-span-2 flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Описание
                            <textarea
                              value={form.description}
                              onChange={(e) => setForm({ ...form, description: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                              rows={3}
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Двигатель
                            <input
                              value={form.engine}
                              onChange={(e) => setForm({ ...form, engine: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Объем двигателя, л
                            <input
                              type="number"
                              step="0.1"
                              value={form.engineVolume}
                              onChange={(e) => setForm({ ...form, engineVolume: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Трансмиссия
                            <input
                              value={form.transmission}
                              onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Привод
                            <input
                              value={form.drive}
                              onChange={(e) => setForm({ ...form, drive: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Топливо
                            <input
                              value={form.fuel}
                              onChange={(e) => setForm({ ...form, fuel: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Разгон 0-100 км/ч
                            <input
                              value={form.acceleration}
                              onChange={(e) => setForm({ ...form, acceleration: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="md:col-span-1 flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Галерея (через запятую)
                            <textarea
                              value={form.galleryText}
                              onChange={(e) => setForm({ ...form, galleryText: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                              rows={3}
                            />
                          </label>
                          <label className="md:col-span-1 flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Особенности (каждая с новой строки)
                            <textarea
                              value={form.featuresText}
                              onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                              rows={3}
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Владельцы
                            <input
                              value={form.owners}
                              onChange={(e) => setForm({ ...form, owners: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Налог
                            <input
                              value={form.tax}
                              onChange={(e) => setForm({ ...form, tax: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Состояние
                            <input
                              value={form.condition}
                              onChange={(e) => setForm({ ...form, condition: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            ПТС
                            <input
                              value={form.pts}
                              onChange={(e) => setForm({ ...form, pts: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Таможня
                            <input
                              value={form.customs}
                              onChange={(e) => setForm({ ...form, customs: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Комплектация
                            <input
                              value={form.equipment}
                              onChange={(e) => setForm({ ...form, equipment: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                            Цвет
                            <input
                              value={form.color}
                              onChange={(e) => setForm({ ...form, color: e.target.value })}
                              className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
                            />
                          </label>
                        </div>
                        {editingCar?.image && (
                          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                            Текущее изображение: <code>{editingCar.image}</code>
                          </p>
                        )}
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}

function CreateForm({ onSubmit }: { onSubmit: (data: FormData) => Promise<void> }) {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      await onSubmit(formData);
      e.currentTarget.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl border p-4 dark:border-white/10 md:grid-cols-6">
      <input
        name="name"
        placeholder="Название"
        className="md:col-span-2 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="year"
        type="number"
        placeholder="Год"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="price"
        type="number"
        placeholder="Цена"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="body"
        placeholder="Кузов (Sedan, SUV...)"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="power"
        type="number"
        placeholder="Л.с."
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="mileage"
        type="number"
        placeholder="Пробег, км"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="image"
        placeholder="Ссылка на изображение"
        className="md:col-span-2 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="engine"
        placeholder="Двигатель"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="engineVolume"
        type="number"
        step="0.1"
        placeholder="Объем двигателя, л"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="transmission"
        placeholder="Трансмиссия"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="drive"
        placeholder="Привод"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="fuel"
        placeholder="Топливо"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="acceleration"
        placeholder="Разгон 0-100"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="owners"
        placeholder="Владельцы"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="tax"
        placeholder="Налог"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="condition"
        placeholder="Состояние"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="pts"
        placeholder="ПТС"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="customs"
        placeholder="Таможня"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="equipment"
        placeholder="Комплектация"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <input
        name="color"
        placeholder="Цвет"
        className="rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
      />
      <textarea
        name="description"
        placeholder="Описание"
        className="md:col-span-3 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
        rows={2}
      />
      <textarea
        name="features"
        placeholder="Особенности (каждая с новой строки)"
        className="md:col-span-3 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
        rows={2}
      />
      <textarea
        name="gallery"
        placeholder="Галерея (ссылки через запятую)"
        className="md:col-span-6 rounded-md border border-black/10 px-3 py-2 text-sm dark:border-white/20 dark:bg-transparent"
        rows={2}
      />
      <button
        type="submit"
        disabled={submitting}
        className="md:col-span-6 inline-flex items-center justify-center rounded-md bg-yellow-500 px-4 py-2 font-semibold text-black shadow hover:bg-yellow-400 disabled:opacity-60"
      >
        {submitting ? "Отправка..." : "Отправить"}
      </button>
    </form>
  );
}
