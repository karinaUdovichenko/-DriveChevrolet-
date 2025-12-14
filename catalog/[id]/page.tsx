import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { readJson } from "@/lib/fileDb";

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
  owners?: string;
  tax?: string;
  condition?: string;
  pts?: string;
  customs?: string;
  equipment?: string;
  color?: string;
  gallery?: string[];
  features?: string[];
};

async function getCar(id: string): Promise<Car | undefined> {
  const cars = await readJson<Car[]>("cars", []);
  return cars.find((item) => item.id === id);
}

type Params = { params: { id: string } };

export async function generateStaticParams() {
  const cars = await readJson<Car[]>("cars", []);
  return cars.map((car) => ({ id: car.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const car = await getCar(id);
  if (!car) {
    return {
      title: "Модель не найдена — Каталог Chevrolet",
    };
  }
  return {
    title: `${car.name} — характеристики и цена`,
    description: car.description,
  };
}

export default async function CarPage({ params }: Params) {
  const { id } = await params;
  const car = await getCar(id);
  if (!car) {
    notFound();
  }

  const specs: { label: string; value?: string | number }[] = [
    { label: "Год выпуска", value: car.year },
    { label: "Тип кузова", value: car.body },
    { label: "Пробег", value: car.mileage !== undefined ? `${car.mileage.toLocaleString("ru-RU")} км` : undefined },
    { label: "Объем двигателя", value: car.engineVolume !== undefined ? `${car.engineVolume.toFixed(1)} л` : undefined },
    { label: "Мощность", value: car.power ? `${car.power} л.с.` : undefined },
    { label: "Двигатель", value: car.engine },
    { label: "Трансмиссия", value: car.transmission },
    { label: "Привод", value: car.drive },
    { label: "Топливо", value: car.fuel },
    { label: "Разгон 0-100 км/ч", value: car.acceleration },
    { label: "Комплектация", value: car.equipment },
    { label: "Владельцы", value: car.owners },
    { label: "Налог", value: car.tax },
    { label: "Состояние", value: car.condition },
    { label: "ПТС", value: car.pts },
    { label: "Таможня", value: car.customs },
    { label: "Цвет", value: car.color },
  ];

  const formattedPrice = new Intl.NumberFormat("ru-RU").format(car.price);

  return (
    <section className="py-10">
      <nav className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        <Link href="/catalog" className="underline underline-offset-2">
          Каталог
        </Link>{" "}
        / {car.name}
      </nav>
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{car.name}</h1>
          <span className="rounded-full border border-yellow-500/60 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-yellow-700 dark:text-yellow-300">
            {car.year} год
          </span>
          {car.mileage !== undefined && (
            <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:border-white/10 dark:text-gray-200">
              Пробег {car.mileage.toLocaleString("ru-RU")} км
            </span>
          )}
        </div>
        <p className="text-2xl font-semibold text-yellow-600 dark:text-yellow-400">{formattedPrice} ₽</p>
        {car.description && <p className="text-gray-700 dark:text-gray-300">{car.description}</p>}
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          {car.gallery && car.gallery.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
                <Image
                  src={car.gallery[0]}
                  alt={`${car.name} — основное фото`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover"
                />
              </div>
              <div className="grid gap-4">
                {car.gallery.slice(1, 3).map((item) => (
                  <div key={item} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
                    <Image src={item} alt={`${car.name} — фото`} fill sizes="(max-width: 1024px) 100vw, 320px" className="object-cover" />
                  </div>
                ))}
              </div>
              {car.gallery.length > 3 && (
                <div className="lg:col-span-2">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {car.gallery.slice(3).map((item, index) => (
                      <div key={item} className="relative aspect-video overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
                        <Image
                          src={item}
                          alt={`${car.name} — фото ${index + 4}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 240px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            car.image && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover"
                />
              </div>
            )
          )}

          {car.features && car.features.length > 0 && (
            <section className="rounded-xl border border-black/10 p-6 dark:border-white/10">
              <h2 className="text-xl font-semibold">Ключевые особенности</h2>
              <ul className="mt-3 grid gap-2 text-gray-700 dark:text-gray-300 sm:grid-cols-2">
                {car.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-yellow-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <section className="rounded-xl border border-black/10 p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-xl font-semibold">Технические характеристики</h2>
            <dl className="mt-4 space-y-3 text-sm text-gray-700 dark:text-gray-300">
              {specs.map(
                (item) =>
                  item.value && (
                    <div key={item.label} className="flex justify-between gap-4 border-b border-dashed border-black/10 pb-2 last:border-b-0">
                      <dt className="font-medium text-gray-500 dark:text-gray-400">{item.label}</dt>
                      <dd className="text-right">{item.value}</dd>
                    </div>
                  ),
              )}
            </dl>
          </section>

          <section className="rounded-xl border border-black/10 p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-xl font-semibold">Записаться на тест-драйв</h2>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              Оставьте заявку, и менеджер свяжется с вами в течение рабочего дня для подтверждения даты и времени тест-драйва.
            </p>
            <Link
              href={`/test-drive?model=${encodeURIComponent(car.name)}`}
              className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-yellow-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-yellow-400"
            >
              Оформить заявку
            </Link>
          </section>
        </aside>
      </div>
    </section>
  );
}

