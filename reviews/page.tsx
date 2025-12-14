import { readJson } from "@/lib/fileDb";

type Review = { id: string; name: string; text: string; rating?: number; createdAt: string };

export const dynamic = "force-dynamic";

async function getReviews(): Promise<Review[]> {
  const list = await readJson<Review[]>("reviews", []);
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Отзывы</h1>
      {reviews.length === 0 ? (
        <p className="rounded-xl border border-dashed border-black/10 p-6 text-sm text-gray-600 dark:border-white/10 dark:text-gray-300">
          Отзывов пока нет. Будьте первым, кто поделится впечатлениями.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.id} className="rounded-xl border p-5 dark:border-white/10">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold">{r.name}</h3>
                {r.rating && (
                  <span className="inline-flex items-center rounded-full bg-yellow-500/20 px-2 py-0.5 text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                    {r.rating} из 5
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{r.text}</p>
              <p className="mt-4 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {new Date(r.createdAt).toLocaleDateString("ru-RU")}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
