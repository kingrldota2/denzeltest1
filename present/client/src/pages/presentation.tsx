// Файл: A:\present\client\src\pages\Presentation.tsx

import { Target, TrendingUp, CheckCircle } from "lucide-react";
import { Link } from "wouter";

// --- Компонент для карточки слайда ---
const SlideCard = ({ title, slideNumber, children }: { title: string, slideNumber: string, children: React.ReactNode }) => (
  <div className="bg-card border border-border rounded-xl p-8 mb-8 animate-in fade-in duration-500">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-3xl font-bold text-accent">{title}</h2>
      <span className="text-sm font-mono bg-muted text-muted-foreground px-3 py-1 rounded-full">Слайд {slideNumber}/5</span>
    </div>
    {children}
  </div>
);

// --- Основной комп ---
export default function Presentation() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center">
            <h1 className="text-2xl font-bold text-accent mb-2">Домашняя работа №1: «Я и мои цели в DS»</h1>
            <Link href="/">
                <a className="text-accent hover:underline">← Вернуться к полному портфолио</a>
            </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <SlideCard title="Кто я" slideNumber="1">
          <p className="text-lg mb-2"><strong>Имя:</strong> Иса Сыргаков</p>
          <p className="text-lg mb-4"><strong>Образование/Роль:</strong> Студент Computer Science (Hoseo University), разработчик с опытом в FinTech и системном администрировании.</p>
          <p className="text-lg"><strong>Почему я хочу в DS:</strong> Мой интерес вырос из алгоритмического трейдинга, где я увидел силу данных для принятия решений. Я хочу перейти от создания правил к поиску скрытых закономерностей и созданию интеллектуальных систем, которые могут прогнозировать и адаптироваться.</p>
        </SlideCard>

        <SlideCard title="Стартовые навыки" slideNumber="2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 className="text-xl font-semibold text-accent mb-3">Технический стек:</h3>
                    <ul className="space-y-2 list-inside">
                        <li><strong>Python:</strong> Уверенно опыт в скриптах и анализе.</li>
                        <li><strong>SQL:</strong> Базовый уровень (SELECT, JOIN), готов к углублению.</li>
                        <li><strong>Математика:</strong> Хорошая база в линейной алгебре и статистике.</li>
                        <li><strong>Прочее:</strong> C++, ARCH Linux, Git, Docker, MQL и т.д.</li>
                    </ul>
                </div>
                <div className="text-center">
                    <h3 className="text-xl font-semibold text-accent mb-3">Портфолио:</h3>
                    <div className="bg-white p-2 rounded-lg inline-block">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://github.com/GreedFox233696" alt="QR Code to GitHub" />
                    </div>
                    <a href="https://github.com/GreedFox233696" target="_blank" rel="noopener noreferrer" className="block mt-2 text-accent hover:underline">github.com/GreedFox233696</a>
                </div>
            </div>
        </SlideCard>

        <SlideCard title="Целевая роль: Junior Data Scientist" slideNumber="3">
            <p className="mb-4">Я нацелен на позицию, где смогу применять как аналитические, так и инженерные навыки для создания end-to-end DS-решений.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img src="https://i.imgur.com/gY5B0bW.png" alt="Вакансия 1" className="rounded-lg border-2 border-border" />
                <img src="https://i.imgur.com/s4a2xYc.png" alt="Вакансия 2" className="rounded-lg border-2 border-border" />
            </div>
            <p className="text-sm text-muted-foreground mt-2 text-center">Примеры вакансий с hh.ru, ключевые требования выделены.</p>
        </SlideCard>

        <SlideCard title="Что подтянуть (Гэп-анализ )" slideNumber="4">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-border">
                        <th className="p-2 text-accent">Требование</th>
                        <th className="p-2 text-accent">Мой уровень</th>
                        <th className="p-2 text-accent">Как закрываю</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-border/50">
                        <td className="p-2">ML-фреймворки (Pandas, PyTorch)</td>
                        <td className="p-2">Теоретическое понимание</td>
                        <td className="p-2">Практика на курсе, пет-проект по классификации</td>
                    </tr>
                    <tr className="border-b border-border/50">
                        <td className="p-2">Продвинутый SQL (оконные функции)</td>
                        <td className="p-2">Базовый</td>
                        <td className="p-2">Решение задач на LeetCode/HackerRank, работа с учебными базами данных</td>
                    </tr>
                    <tr>
                        <td className="p-2">A/B тестирование и статистика</td>
                        <td className="p-2">Теоретические знания</td>
                        <td className="p-2">Изучение кейсов, реализация симуляций на Python, проект на курсе</td>
                    </tr>
                </tbody>
            </table>
        </SlideCard>

        <SlideCard title="Цели на курс (SMART)" slideNumber="5">
            <ul className="space-y-4">
                <li className="flex items-start gap-3">
                    <Target className="w-6 h-6 text-accent mt-1 flex-shrink-0"/>
                    <div><strong>1. Создать пет-проект:</strong> К концу курса разработать и выложить на GitHub проект по прогнозированию временных рядов (например, цен на акции), используя Scikit-learn/Pandas/PyTorch.</div>
                </li>
                <li className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-accent mt-1 flex-shrink-0"/>
                    <div><strong>2. Уверенно владеть SQL:</strong> За 3 месяца решить 50+ задач по SQL средней сложности на LeetCode и уметь применять оконные функции на практике.</div>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0"/>
                    <div><strong>3. Пройти техническое собеседование:</strong> К концу курса успешно пройти как минимум одно учебное собеседование на позицию Junior Data Scientist, уверенно отвечая на вопросы по статистике и ML.</div>
                </li>
            </ul>
        </SlideCard>
      </main>
    </div>
  );
}
