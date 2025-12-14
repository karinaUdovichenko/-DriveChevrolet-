"use client";

import { useEffect, useRef, useState } from "react";

type Message = { id: string; role: "user" | "assistant"; text: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Здравствуйте! Чем можем помочь?",
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function onSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { id: crypto.randomUUID(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    // very simple bot: searches FAQs keywords
    const answer = getCannedAnswer(text);
    const botMsg: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      text: answer,
    };
    setTimeout(() => setMessages((prev) => [...prev, botMsg]), 300);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <div className="mb-3 w-80 overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-black/10 px-3 py-2 text-sm font-medium dark:border-white/10">
            Онлайн-чат
            <button
              onClick={() => setOpen(false)}
              className="rounded px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
            >
              ✕
            </button>
          </div>
          <div className="max-h-80 space-y-2 overflow-y-auto px-3 py-3 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[80%] rounded-lg bg-yellow-500 px-2.5 py-1.5 text-black"
                    : "mr-auto max-w-[85%] rounded-lg bg-gray-100 px-2.5 py-1.5 text-gray-900 dark:bg-white/10 dark:text-gray-100"
                }
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form onSubmit={onSend} className="flex gap-2 border-t border-black/10 p-2 dark:border-white/10">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Напишите вопрос..."
              className="flex-1 rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-400 dark:border-white/20 dark:bg-transparent"
            />
            <button className="rounded-md bg-yellow-500 px-3 text-sm font-semibold text-black">Отпр.</button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500 text-black shadow-lg transition hover:bg-yellow-400"
        aria-label="Открыть чат"
      >
        💬
      </button>
    </div>
  );
}

function getCannedAnswer(q: string): string {
  const text = q.toLowerCase();
  if (text.includes("модел") || text.includes("какие авто")) {
    return "Представлены популярные модели Chevrolet: Aveo, Cruze, Malibu, Equinox, Tahoe и Silverado.";
  }
  if (text.includes("кредит") || text.includes("лизинг")) {
    return "Да, доступны кредит и лизинг. Менеджер подберёт условия под ваш бюджет.";
  }
  if (text.includes("тест") || text.includes("drive") || text.includes("драйв")) {
    return "Вы можете записаться на бесплатный тест-драйв в разделе ‘Запись на тест-драйв’.";
  }
  if (text.includes("документ")) {
    return "Для покупки нужны паспорт, ИНН и водительское удостоверение. Для юрлиц — учредительные документы и доверенность.";
  }
  return "Спасибо за вопрос! Мы скоро свяжемся с вами или попробуйте раздел FAQ.";
}


