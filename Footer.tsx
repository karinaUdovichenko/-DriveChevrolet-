export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-gray-900 dark:text-gray-100">
              Контакты
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>Телефон: +7 (900) 123-45-67</li>
              <li>Почта: info@drivechevrolet.ru</li>
              <li>Адрес: г. Москва, пр-т Примерный, 1</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-gray-900 dark:text-gray-100">
              График работы
            </h3>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              Ежедневно с 09:00 до 20:00
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-gray-900 dark:text-gray-100">
              Соцсети
            </h3>
            <div className="mt-3 flex gap-3 text-sm">
              <a className="underline hover:text-yellow-600" href="#" aria-label="VK">
                VK
              </a>
              <a className="underline hover:text-yellow-600" href="#" aria-label="Telegram">
                Telegram
              </a>
              <a className="underline hover:text-yellow-600" href="#" aria-label="TikTok">
                TikTok
              </a>
              <a className="underline hover:text-yellow-600" href="#" aria-label="Instagram">
                Instagram
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-gray-500">© {new Date().getFullYear()} DriveChevrolet.</p>
      </div>
    </footer>
  );
}


