const FAQ = [
  {
    q: "Какие модели Шевроле представлены в вашем автосалоне?",
    a: "В нашем автосалоне вы найдете широкий ассортимент моделей Chevrolet: компактные автомобили, кроссоверы, внедорожники и пикапы. Среди популярных — Chevrolet Aveo, Cruze, Malibu, Equinox, Tahoe и Silverado.",
  },
  {
    q: "Можно ли оформить кредит или лизинг на покупку автомобиля?",
    a: "Да, мы предоставляем услуги по кредитованию и лизингу с разными условиями и ставками. Наш менеджер поможет подобрать оптимальную программу.",
  },
  {
    q: "Есть ли возможность тест-драйва?",
    a: "Да, вы можете записаться на бесплатный тест-драйв выбранной модели на странице 'Запись на тест-драйв'.",
  },
  {
    q: "Какие документы нужны для покупки автомобиля?",
    a: "Для физических лиц — паспорт, ИНН и водительское удостоверение. Для юридических лиц — документы организации и доверенность (если покупает представитель).",
  },
];

export default function FAQPage() {
  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Частые вопросы</h1>
      <div className="divide-y rounded-xl border dark:divide-white/10 dark:border-white/10">
        {FAQ.map((item, i) => (
          <details key={i} className="group p-5">
            <summary className="cursor-pointer list-none text-lg font-medium">
              {item.q}
            </summary>
            <p className="mt-2 text-gray-700 dark:text-gray-300">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}


