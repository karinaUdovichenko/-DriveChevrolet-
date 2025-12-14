import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readJson } from "@/lib/fileDb";
import Link from "next/link";
import ProfileReviewForm from "@/components/ProfileReviewForm";

type Role = "ADMIN" | "CLIENT";
type User = {
  id: string;
  name: string;
  username: string;
  email?: string;
  phone?: string;
  role: Role;
};

async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const username = cookieStore.get("username")?.value;
  const roleCookie = cookieStore.get("role")?.value as Role | undefined;
  if (!username) return null;

  const users = await readJson<(User & { password: string })[]>("users", []);
  const user = users.find((item) => item.username === username || item.email === username || item.phone === username);
  if (!user) {
    return {
      id: "anonymous",
      name: username,
      username,
      role: roleCookie ?? "CLIENT",
    };
  }
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/auth/login");
  }

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Личный кабинет</h1>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl border border-black/10 p-6 dark:border-white/10">
          <h2 className="text-xl font-semibold">Персональная информация</h2>
          <dl className="mt-4 space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Имя</dt>
              <dd className="text-base font-medium text-gray-900 dark:text-gray-100">{user.name}</dd>
            </div>
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Логин</dt>
              <dd className="text-base font-medium text-gray-900 dark:text-gray-100">{user.username}</dd>
            </div>
            {user.phone && (
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Телефон</dt>
                <dd className="text-base font-medium text-gray-900 dark:text-gray-100">{user.phone}</dd>
              </div>
            )}
            {user.email && (
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Электронная почта</dt>
                <dd className="text-base font-medium text-gray-900 dark:text-gray-100">{user.email}</dd>
              </div>
            )}
          </dl>
        </div>
        <aside className="space-y-6">
          <div className="rounded-xl border border-black/10 p-6 dark:border-white/10 dark:bg-white/5">
            <h2 className="text-lg font-semibold">Статус</h2>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              Роль: {user.role === "ADMIN" ? "Администратор" : "Клиент автосалона"}
            </p>
            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                className="mt-4 inline-flex w-full items-center justify-center rounded-md border border-black/10 px-3 py-2 text-sm font-medium transition hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
              >
                Перейти в админ-панель
              </Link>
            )}
          </div>
          {user.role === "ADMIN" ? (
            <div className="rounded-xl border border-black/10 p-6 dark:border-white/10 dark:bg-white/5">
              <h2 className="text-lg font-semibold">Управление аккаунтом</h2>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                Для изменения личных данных обратитесь к администратору салона или свяжитесь с нами по контактам, указанным
                на сайте.
              </p>
              <Link
                href="/reviews"
                className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-yellow-500 px-3 py-2 text-sm font-semibold text-black transition hover:bg-yellow-400"
              >
                Смотреть отзывы
              </Link>
            </div>
          ) : (
            <div className="rounded-xl border border-black/10 p-6 dark:border-white/10 dark:bg-white/5">
              <h2 className="text-lg font-semibold">Оставьте отзыв</h2>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                Поделитесь впечатлениями о визите в салон, сервисе или выбранной модели. Ваш отзыв поможет другим клиентам.
              </p>
              <div className="mt-4">
                <ProfileReviewForm defaultName={user.name || user.username} />
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

