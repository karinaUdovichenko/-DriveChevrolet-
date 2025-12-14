"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Car = {
  id: string;
  name: string;
  year: number;
  price: number;
  body?: string;
  power?: number;
  image?: string;
  description?: string;
  engine?: string;
  transmission?: string;
  drive?: string;
  fuel?: string;
  acceleration?: string;
  mileage?: number;
  engineVolume?: number;
  owners?: string;
  tax?: string;
  condition?: string;
  pts?: string;
  customs?: string;
  equipment?: string;
  color?: string;
};

export default function CatalogPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [model, setModel] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minYear, setMinYear] = useState("");
  const [maxYear, setMaxYear] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [selectedBodies, setSelectedBodies] = useState<string[]>([]);
  const [selectedDrives, setSelectedDrives] = useState<string[]>([]);
  const [selectedTransmissions, setSelectedTransmissions] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/cars", { cache: "no-store" });
        if (!res.ok) throw new Error("Не удалось получить каталог");
        const data = (await res.json()) as Car[];
        setCars(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Неизвестная ошибка");
      } finally {
        setLoading(false);
      }
    }
    load().catch((e) => setError(String(e)));
  }, []);

  const years = useMemo(() => {
    return Array.from(new Set(cars.map((car) => car.year))).sort((a, b) => b - a);
  }, [cars]);

  const bodyOptions = useMemo(() => {
    return Array.from(new Set(cars.map((car) => car.body).filter((value): value is string => Boolean(value)))).sort((a, b) =>
      a.localeCompare(b),
    );
  }, [cars]);

  const driveOptions = useMemo(() => {
    return Array.from(new Set(cars.map((car) => car.drive).filter((value): value is string => Boolean(value)))).sort(
      (a, b) => a.localeCompare(b),
    );
  }, [cars]);

  const transmissionOptions = useMemo(() => {
    return Array.from(
      new Set(cars.map((car) => car.transmission).filter((value): value is string => Boolean(value))),
    ).sort((a, b) => a.localeCompare(b));
  }, [cars]);

  const models = useMemo(() => {
    return cars.map((car) => ({ id: car.id, name: car.name })).sort((a, b) => a.name.localeCompare(b.name));
  }, [cars]);

  const toggleValue = (value: string, list: string[], setter: (next: string[]) => void) => {
    if (list.includes(value)) {
      setter(list.filter((option) => option !== value));
    } else {
      setter([...list, value]);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setModel("");
    setMinPrice("");
    setMaxPrice("");
    setMinYear("");
    setMaxYear("");
    setMinMileage("");
    setMaxMileage("");
    setSelectedBodies([]);
    setSelectedDrives([]);
    setSelectedTransmissions([]);
  };

  const filtered = useMemo(() => {
    const hasMinPrice = minPrice !== "";
    const hasMaxPrice = maxPrice !== "";
    const min = hasMinPrice ? Number(minPrice) : 0;
    const max = hasMaxPrice ? Number(maxPrice) : Number.MAX_SAFE_INTEGER;
    const hasMinYear = minYear !== "";
    const hasMaxYear = maxYear !== "";
    const yearFrom = hasMinYear ? Number(minYear) : 0;
    const yearTo = hasMaxYear ? Number(maxYear) : Number.MAX_SAFE_INTEGER;
    const hasMinMileage = minMileage !== "";
    const hasMaxMileage = maxMileage !== "";
    const mileageFrom = hasMinMileage ? Number(minMileage) : 0;
    const mileageTo = hasMaxMileage ? Number(maxMileage) : Number.MAX_SAFE_INTEGER;
    return cars.filter((car) => {
      const matchesQuery = query ? car.name.toLowerCase().includes(query.toLowerCase()) : true;
      const matchesModel = model ? car.id === model : true;
      const matchesYearFrom = hasMinYear ? car.year >= yearFrom : true;
      const matchesYearTo = hasMaxYear ? car.year <= yearTo : true;
      const matchesMin = hasMinPrice ? car.price >= min : true;
      const matchesMax = hasMaxPrice ? car.price <= max : true;
      const matchesBodies =
        selectedBodies.length === 0 || (car.body ? selectedBodies.includes(car.body) : false);
      const matchesDrives =
        selectedDrives.length === 0 || (car.drive ? selectedDrives.includes(car.drive) : false);
      const matchesTransmissions =
        selectedTransmissions.length === 0 || (car.transmission ? selectedTransmissions.includes(car.transmission) : false);
      const mileageValue = car.mileage ?? 0;
      const matchesMileageMin = hasMinMileage ? mileageValue >= mileageFrom : true;
      const matchesMileageMax = hasMaxMileage ? mileageValue <= mileageTo : true;
      return (
        matchesQuery &&
        matchesModel &&
        matchesYearFrom &&
        matchesYearTo &&
        matchesMin &&
        matchesMax &&
        matchesBodies &&
        matchesDrives &&
        matchesTransmissions &&
        matchesMileageMin &&
        matchesMileageMax
      );
    });
  }, [
    cars,
    query,
    model,
    minYear,
    maxYear,
    minPrice,
    maxPrice,
    selectedBodies,
    selectedDrives,
    selectedTransmissions,
    minMileage,
    maxMileage,
  ]);

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Каталог</h1>

      <div className="rounded-3xl border border-black/10 bg-white/90 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-black/60">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Поиск по названию
            </label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Например, Camaro"
              className="mt-1 w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            />
          </div>
          <div className="md:col-span-3">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Модель
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="mt-1 w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            >
              <option value="">Все модели</option>
              {models.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Цена, ₽
            </label>
            <div className="mt-1 flex gap-2">
              <input
                type="number"
                min={0}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="от"
                className="w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
              />
              <input
                type="number"
                min={0}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="до"
                className="w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Год от
            </label>
            <select
              value={minYear}
              onChange={(e) => setMinYear(e.target.value)}
              className="mt-1 w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            >
              <option value="">Любой</option>
              {years
                .slice()
                .reverse()
                .map((value) => (
                  <option key={value} value={String(value)}>
                    {value}
                  </option>
                ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Год до
            </label>
            <select
              value={maxYear}
              onChange={(e) => setMaxYear(e.target.value)}
              className="mt-1 w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            >
              <option value="">Любой</option>
              {years.map((value) => (
                <option key={value} value={String(value)}>
                  {value}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Пробег, км
            </label>
            <div className="mt-1 flex gap-2">
              <input
                type="number"
                min={0}
                value={minMileage}
                onChange={(e) => setMinMileage(e.target.value)}
                placeholder="от"
                className="w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
              />
              <input
                type="number"
                min={0}
                value={maxMileage}
                onChange={(e) => setMaxMileage(e.target.value)}
                placeholder="до"
                className="w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
              />
            </div>
          </div>
          <div className="md:col-span-2 flex items-end justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-white/20 dark:text-gray-100 dark:hover:bg-white/10"
            >
              Сбросить
            </button>
          </div>
        </div>

        {bodyOptions.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Тип кузова</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {bodyOptions.map((option) => {
                const active = selectedBodies.includes(option);
                return (
                  <button
                    type="button"
                    key={option}
                    onClick={() => toggleValue(option, selectedBodies, setSelectedBodies)}
                    className={
                      "rounded-full border px-4 py-2 text-sm font-medium transition " +
                      (active
                        ? "border-yellow-500 bg-yellow-500 text-black shadow-sm"
                        : "border-black/10 text-gray-700 hover:border-yellow-500 hover:text-yellow-600 dark:border-white/20 dark:text-gray-100 dark:hover:text-yellow-400")
                    }
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {transmissionOptions.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Коробка</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {transmissionOptions.map((option) => {
                const active = selectedTransmissions.includes(option);
                return (
                  <button
                    type="button"
                    key={option}
                    onClick={() => toggleValue(option, selectedTransmissions, setSelectedTransmissions)}
                    className={
                      "rounded-full border px-4 py-2 text-sm font-medium transition " +
                      (active
                        ? "border-yellow-500 bg-yellow-500 text-black shadow-sm"
                        : "border-black/10 text-gray-700 hover:border-yellow-500 hover:text-yellow-600 dark:border-white/20 dark:text-gray-100 dark:hover:text-yellow-400")
                    }
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {driveOptions.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Привод</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {driveOptions.map((option) => {
                const active = selectedDrives.includes(option);
                return (
                  <button
                    type="button"
                    key={option}
                    onClick={() => toggleValue(option, selectedDrives, setSelectedDrives)}
                    className={
                      "rounded-full border px-4 py-2 text-sm font-medium transition " +
                      (active
                        ? "border-yellow-500 bg-yellow-500 text-black shadow-sm"
                        : "border-black/10 text-gray-700 hover:border-yellow-500 hover:text-yellow-600 dark:border-white/20 dark:text-gray-100 dark:hover:text-yellow-400")
                    }
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20">
          {error}
        </p>
      )}

      {loading ? (
        <p className="mt-8 text-sm text-gray-600 dark:text-gray-300">Загрузка каталога…</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <article key={car.id} className="flex h-full flex-col overflow-hidden rounded-xl border transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10">
              <div className="relative h-48 w-full bg-gray-100 dark:bg-white/5">
                {car.image ? (
                  <Image src={car.image} alt={car.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 400px" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-gray-500 dark:text-gray-400">
                    Изображение недоступно
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">{car.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {car.body || "—"} • {car.year} г. • {car.power ? `${car.power} л.с.` : "мощность уточняется"}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    {car.engineVolume ? `${car.engineVolume.toFixed(1)} л` : "Объем уточняется"} •{" "}
                    {car.transmission || "Коробка"} • {car.drive || "Привод"}
                  </p>
                </div>
                {car.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">{car.description}</p>
                )}
                {car.mileage !== undefined && (
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Пробег: {car.mileage.toLocaleString("ru-RU")} км
                  </p>
                )}
                {car.color && (
                  <p className="text-sm text-gray-600 dark:text-gray-300">Цвет: {car.color}</p>
                )}
                <p className="text-base font-semibold">{car.price.toLocaleString("ru-RU")} ₽</p>
                <div className="mt-auto flex gap-2">
                  <Link
                    href={`/catalog/${car.id}`}
                    className="flex-1 rounded-md bg-yellow-500 px-3 py-2 text-center text-sm font-semibold text-black transition hover:bg-yellow-400"
                  >
                    Подробнее
                  </Link>
                  <Link
                    href="/test-drive"
                    className="flex-1 rounded-md border border-black/10 px-3 py-2 text-center text-sm font-medium transition hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
                  >
                    Тест-драйв
                  </Link>
                </div>
              </div>
            </article>
          ))}
          {!filtered.length && !error && (
            <div className="sm:col-span-2 lg:col-span-3">
              <div className="rounded-xl border border-dashed p-8 text-center text-sm text-gray-600 dark:border-white/10 dark:text-gray-300">
                Нет моделей, подходящих под выбранные критерии. Сбросьте фильтры или уточните запрос.
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
