import Link from "next/link";

export default function AdminHome() {
  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Админ-панель</h1>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li className="rounded-xl border p-5 dark:border-white/10">
          <h3 className="font-semibold">Каталог</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Управление моделями</p>
          <Link href="/admin/cars" className="mt-3 inline-block underline">Перейти</Link>
        </li>
        <li className="rounded-xl border p-5 dark:border-white/10">
          <h3 className="font-semibold">Отзывы</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Модерация отзывов</p>
          <Link href="/admin/reviews" className="mt-3 inline-block underline">Перейти</Link>
        </li>
        <li className="rounded-xl border p-5 dark:border-white/10">
          <h3 className="font-semibold">FAQ</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Вопросы и ответы</p>
          <Link href="/admin/faq" className="mt-3 inline-block underline">Перейти</Link>
        </li>
        <li className="rounded-xl border p-5 dark:border-white/10">
          <h3 className="font-semibold">Тест-драйвы</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Заявки на тест-драйв</p>
          <Link href="/admin/bookings" className="mt-3 inline-block underline">Перейти</Link>
        </li>
      </ul>
    </section>
  );
}


