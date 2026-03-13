// Файл: A:\present\client\src\pages\Home.tsx

import { useState } from "react";
import { Code2, Mail, Github, Phone, MapPin, Award, BookOpen, Briefcase, ExternalLink } from "lucide-react";
import { Link } from "wouter"; 

type Section = "about" | "education" | "projects" | "achievements" | "contact";

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("about");

  const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
    { id: "about", label: "Обо мне", icon: <Code2 className="w-4 h-4" /> },
    { id: "education", label: "Образование", icon: <BookOpen className="w-4 h-4" /> },
    { id: "projects", label: "Проекты", icon: <Briefcase className="w-4 h-4" /> },
    { id: "achievements", label: "Достижения", icon: <Award className="w-4 h-4" /> },
    { id: "contact", label: "Контакты", icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* --- ССЫЛКА НА ПРЕЗЕНТАЦИЮ --- */}
          <div className="text-right mb-4">
            <Link href="/presentation">
              <a className="text-sm text-accent hover:underline flex items-center justify-end gap-1">
                Презентация (ДЗ)
                <ExternalLink className="w-4 h-4" />
              </a>
            </Link>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent rounded flex items-center justify-center">
              <Code2 className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-accent">GreedFox</h1>
              <p className="text-sm text-muted-foreground">Isa Syrgakov(fox) | Data Science & Development</p>
            </div>
          </div>

          <nav className="flex gap-2 overflow-x-auto pb-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded transition-colors whitespace-nowrap text-sm font-medium ${
                  activeSection === item.id
                    ? "bg-accent text-accent-foreground"
                    : "bg-card text-foreground hover:bg-muted border border-border"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* About Section */}
        {activeSection === "about" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-accent mb-4">Обо мне</h2>
              <div className="space-y-4 text-foreground">
                <p className="leading-relaxed">
                  Привет! Я <span className="text-accent font-semibold">Иса Сыргаков</span> — разработчик и аналитик данных из Бишкека, Кыргызстан. Мой путь в технологиях начался с увлечения программированием и алгоритмами, которое переросло в профессиональный опыт в области финтеха, веб-разработки и системного администрирования.
                </p>
                <p className="leading-relaxed">
                  Я специализируюсь на <span className="text-accent font-semibold">Data Science</span>, <span className="text-accent font-semibold">алгоритмической торговле</span> и <span className="text-accent font-semibold">разработке интуитивных интерфейсов</span>. Мой опыт включает работу с C++, Python, JavaScript и системами Linux.
                </p>
                <p className="leading-relaxed">
                  Я верю в силу данных для решения сложных проблем и стремлюсь создавать этичные, масштабируемые решения. В настоящее время я развиваю свои навыки в области машинного обучения и глубокого анализа данных.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {[
                  { label: "Проектов", value: "15+" },
                  { label: "Лет опыта", value: "5+" },
                  { label: "Страны", value: "3" },
                  { label: "Языков", value: "3" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-muted rounded p-4 text-center">
                    <div className="text-2xl font-bold text-accent">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Education Section */}
        {activeSection === "education" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-3xl font-bold text-accent">Образование</h2>
            {[
              { school: "Hoseo University", location: "Асан, Южная Корея", period: "2024 - 2025", field: "Computer Science", details: "Обучение в одном из ведущих университетов Южной Кореи. Изучение современных технологий и международной среды." },
              { school: "City University", location: "Куала-Лумпур, Малайзия", period: "2023 - 2024", field: "Computer Science", details: "Международный опыт обучения в многокультурной среде. Развитие навыков в области программирования и анализа." },
              { school: "Школа №67", location: "Бишкек, Кыргызстан", period: "2019 - 2022", field: "Среднее образование", details: "Выпускник в топ-20% класса. Активное участие в олимпиадах и внеклассных проектах." },
              { school: "FLEX Program", location: "США", period: "2018", field: "Культурный обмен", details: "Участник программы культурного обмена. Год обучения в американской школе и погружение в американскую культуру." },
            ].map((edu, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start justify-between mb-3">
                  <div><h3 className="text-xl font-bold text-accent">{edu.school}</h3><p className="text-sm text-muted-foreground">{edu.location}</p></div>
                  <span className="text-sm bg-muted text-muted-foreground px-3 py-1 rounded">{edu.period}</span>
                </div>
                <p className="font-semibold text-foreground mb-2">{edu.field}</p>
                <p className="text-foreground text-sm leading-relaxed">{edu.details}</p>
              </div>
            ))}
            <div className="bg-muted border border-border rounded-lg p-6 mt-8">
              <h3 className="font-bold text-accent mb-4">Языки</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { lang: "Русский", level: "Родной" },
                  { lang: "English", level: "Свободный" },
                  { lang: "한국어 (Корейский)", level: "Продвинутый" },
                ].map((lang) => (
                  <div key={lang.lang} className="flex justify-between items-center">
                    <span className="font-semibold">{lang.lang}</span>
                    <span className="text-sm text-accent">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Projects Section */}
        {activeSection === "projects" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-3xl font-bold text-accent">Проекты</h2>
            {[
              { title: "Algorithmic Trading Bot", tech: "C++, MQL5", period: "2020 - 2022", description: "Разработка торгового бота с использованием C++ и MQL5. Реализация стратегий breakout и анализ рыночных данных в реальном времени.", link: "github.com/GreedFox233696/traid-bot" },
              { title: "Frontend Web Prototyping", tech: "React, JavaScript, Tailwind CSS", period: "2024 - 2025", description: "Фрилансовая разработка современных веб-интерфейсов. Создание отзывчивых и интуитивных пользовательских интерфейсов для различных проектов.", link: "github.com/GreedFox233696" },
              { title: "Arch Linux System Setup", tech: "Linux, Bash", period: "2024", description: "Самостоятельная настройка и оптимизация минималистичной системы Arch Linux. Углубленное изучение операционных систем и системного администрирования.", link: "#" },
              { title: "Market Analysis Dashboard", tech: "Python, Pandas, Matplotlib", period: "2019 - 2021", description: "Создание инструментов для анализа рыночных трендов и визуализации данных. Работа в команде GIC Company на анализе финансовых данных.", link: "#" },
            ].map((project, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div><h3 className="text-xl font-bold text-accent">{project.title}</h3><p className="text-sm text-muted-foreground">{project.period}</p></div>
                </div>
                <p className="text-sm text-accent mb-3">{project.tech}</p>
                <p className="text-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                {project.link !== "#" && (<a href={`https://${project.link}`} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-primary text-sm font-semibold">Посмотреть на GitHub →</a> )}
              </div>
            ))}
          </div>
        )}

        {/* Achievements Section */}
        {activeSection === "achievements" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-3xl font-bold text-accent">Достижения</h2>
            {[
              { title: "2-е место на Национальной олимпиаде по программированию", date: "2018.11", level: "Национальный", description: "Выдающиеся результаты в решении сложных алгоритмических задач. Признание за исключительные навыки в конкурентном программировании." },
              { title: "Академические успехи", date: "2023.03", level: "Школьный", description: "Входил в топ-20% выпускного класса. Официальное признание за высокие академические достижения и последовательное отличное обучение." },
              { title: "FLEX Program Alumnus", date: "2018.08", level: "Международный", description: "Сертификат за участие в программе культурного обмена. Лидерство и упорство в достижении целей в новой среде." },
              { title: "Korean Language Proficiency", date: "2024.07", level: "Школьный", description: "Сертификат владения корейским языком. Интенсивное обучение и полное погружение в корейскую культуру и язык." },
              { title: "Project Leadership (NeoCapital)", date: "2022.01 - 2022.06", level: "Профессиональный", description: "Руководство командой разработчиков при создании финансовых программных решений. Управление проектом и координация команды." },
              { title: "Президент класса, Hoseo University", date: "2024", level: "Hoseo University", description: "Признан образцом для подражания за усердие и добросовестное выполнение обязанностей." },
            ].map((achievement, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-1"><Award className="w-5 h-5 text-accent-foreground" /></div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2"><h3 className="text-lg font-bold text-accent">{achievement.title}</h3><span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">{achievement.date}</span></div>
                    <p className="text-xs text-accent mb-2 font-semibold">{achievement.level}</p>
                    <p className="text-foreground text-sm leading-relaxed">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact Section */}
        {activeSection === "contact" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-3xl font-bold text-accent">Контакты</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: <Mail className="w-6 h-6" />, label: "Email", value: "fox233696@gmail.com", link: "mailto:fox233696@gmail.com" },
                { icon: <Phone className="w-6 h-6" />, label: "Телефон", value: "+996 700 77 28 48", link: "tel:+996700772848" },
                { icon: <Phone className="w-6 h-6" />, label: "Kakaotalk", value: "+82 10 3554 1825", link: "tel:+821035541825" },
                { icon: <Phone className="w-6 h-6" />, label: "Discord", value: "fox233696", link: "https://steamcommunity.com/id/GREEDFox/" },
                { icon: <Github className="w-6 h-6" />, label: "GitHub", value: "GreedFox233696", link: "https://github.com/GreedFox233696" },
                { icon: <MapPin className="w-6 h-6" />, label: "Локация", value: "Бишкек, Кыргызстан", link: "#" },
              ].map((contact, idx ) => (
                <a key={idx} href={contact.link} target={contact.link.startsWith("http" ) ? "_blank" : undefined} rel={contact.link.startsWith("http" ) ? "noopener noreferrer" : undefined} className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">{contact.icon}</div>
                    <div><p className="text-sm text-muted-foreground">{contact.label}</p><p className="font-semibold text-foreground group-hover:text-accent transition-colors">{contact.value}</p></div>
                  </div>
                </a>
              ))}
            </div>
            <div className="bg-muted border border-border rounded-lg p-8 text-center">
              <h3 className="text-xl font-bold text-accent mb-3">Давайте сотрудничать!</h3>
              <p className="text-foreground mb-6">Я открыт для новых проектов, сотрудничества и интересных возможностей. Не стесняйтесь связаться со мной!</p>
              <a href="mailto:fox233696@gmail.com" className="inline-block bg-accent text-accent-foreground px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity">Отправить сообщение</a>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-border mt-16 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 GreedFox. Все права защищены. Разработано с ❤️ на React + Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
