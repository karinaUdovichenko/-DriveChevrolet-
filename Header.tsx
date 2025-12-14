"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const nav = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/test-drive", label: "Запись на тест-драйв" },
  { href: "/faq", label: "Частые вопросы" },
];

type SessionUser = {
  name?: string;
  username: string;
  email?: string;
  phone?: string;
  role: "ADMIN" | "CLIENT";
};

export default function Header() {
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);

  useEffect(() => {
    async function loadSession() {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (!res.ok) throw new Error("failed to load session");
        const data = await res.json();
        setUser(data.user);
      } catch {
        setUser(null);
      } finally {
        setLoadingSession(false);
      }
    }
    loadSession().catch(() => setLoadingSession(false));
  }, []);

  const handleLogout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/10 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-white/10 dark:bg-black/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-xl font-semibold tracking-tight">
          <Image
            src="/cars/logo.png"
            alt="DriveChevrolet"
            width={36}
            height={36}
            priority
            className="h-9 w-9"
          />
          <span>DriveChevrolet</span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "text-sm font-medium transition-colors hover:text-yellow-600 " +
                (pathname === item.href ? "text-yellow-600" : "text-gray-700 dark:text-gray-200")
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          {loadingSession ? (
            <span className="text-gray-500 dark:text-gray-400">Загрузка…</span>
          ) : user ? (
            <>
              <Link href="/profile" className="font-semibold text-gray-900 dark:text-gray-100">
                {user.username}
              </Link>
              <span className="text-gray-400">|</span>
              <button
                onClick={handleLogout}
                className="rounded-md border border-black/10 px-3 py-1.5 font-medium transition hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
              >
                Выйти (Logout)
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="rounded-md border px-3 py-1.5 font-medium shadow-sm transition-colors hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10"
              >
                Вход
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                href="/auth/register"
                className="rounded-md bg-yellow-500 px-3 py-1.5 font-semibold text-black shadow-sm transition-colors hover:bg-yellow-400"
              >
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
