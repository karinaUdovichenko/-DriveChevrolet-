export default function Home() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Добро пожаловать в DriveChevrolet
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Официальный онлайн-сайт автосалона Chevrolet: каталог моделей,
            запись на тест-драйв, отзывы клиентов и ответы на частые вопросы.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 dark:border-white/10">
            <h2 className="text-xl font-semibold">Где мы находимся</h2>
            <p className="mt-2 text-gray-700 dark:text-gray-300">
              г. Москва, пр-т Примерный, 1. Удобная парковка и кафе рядом.
            </p>
            <div className="mt-4 overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=37.617734%2C55.751999&z=14&pt=37.617734%2C55.751999~pm2rdl"
                title="DriveChevrolet на карте"
                className="h-64 w-full"
                allowFullScreen
              />
            </div>
          </div>
          <div className="rounded-xl border p-6 dark:border-white/10">
            <h2 className="text-xl font-semibold">Контакты</h2>
            <ul className="mt-2 space-y-1 text-gray-700 dark:text-gray-300">
              <li>Телефон: +7 (900) 123-45-67</li>
              <li>Почта: info@drivechevrolet.ru</li>
              <li>ВК, Telegram, TikTok, Instagram — ссылки в подвале</li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border p-6 dark:border-white/10">
          <h2 className="text-xl font-semibold">История бренда Chevrolet</h2>
          <p className="mt-2 text-gray-700 dark:text-gray-300">
            Марка Chevrolet берёт начало в 1911 году. За более чем вековую
            историю бренд стал синонимом доступных и надёжных автомобилей — от
            компактных моделей до мощных внедорожников и пикапов.
          </p>
          <ul className="mt-3 list-inside list-disc text-gray-700 dark:text-gray-300">
            <li>Фокус на надёжности и практичности в реальной эксплуатации.</li>
            <li>Широкая линейка: Aveo, Cruze, Malibu, Equinox, Tahoe, Silverado.</li>
            <li>Современные технологии безопасности и мультимедиа.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
