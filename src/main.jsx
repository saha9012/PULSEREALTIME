import React, { useEffect, useMemo, useState } from "react"
import { createRoot } from "react-dom/client"
import SoftAurora from "./components/SoftAurora"
import "./styles.css"

const baseEvents = [
  { id: 1, type: "payment", title: "Оплата подтверждена", service: "Billing", level: "ok" },
  { id: 2, type: "order", title: "Новый заказ в очереди", service: "Orders", level: "ok" },
  { id: 3, type: "auth", title: "Вход администратора", service: "Auth", level: "info" },
  { id: 4, type: "sync", title: "Синхронизация остатков", service: "Inventory", level: "warn" },
]

const services = [
  { name: "API Gateway", uptime: "99.98%", load: 42, status: "stable" },
  { name: "Orders", uptime: "99.91%", load: 67, status: "busy" },
  { name: "Billing", uptime: "99.99%", load: 34, status: "stable" },
  { name: "WebSocket Hub", uptime: "99.95%", load: 58, status: "live" },
]

function nextEvent(index) {
  const seed = baseEvents[index % baseEvents.length]
  return {
    ...seed,
    id: Date.now() + index,
    time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
  }
}

function App() {
  const [events, setEvents] = useState(() => [nextEvent(0), nextEvent(1), nextEvent(2)])
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((value) => value + 1)
      setEvents((current) => [nextEvent(current.length + tick), ...current].slice(0, 7))
    }, 2600)

    return () => window.clearInterval(timer)
  }, [tick])

  const stats = useMemo(
    () => [
      ["Live events", events.length * 128],
      ["Avg latency", `${34 + (tick % 8)}ms`],
      ["Active rooms", 18 + (tick % 4)],
      ["Error rate", "0.04%"],
    ],
    [events.length, tick],
  )

  return (
    <main className="page-shell">
      <div className="soft-aurora-background" aria-hidden="true">
        <SoftAurora
          speed={0.6}
          scale={1.45}
          brightness={1.15}
          color1="#f7f7f7"
          color2="#e100ff"
          noiseFrequency={2.5}
          noiseAmplitude={1}
          bandHeight={0.48}
          bandSpread={1}
          octaveDecay={0.1}
          layerOffset={0.18}
          colorSpeed={1}
          enableMouseInteraction
          mouseInfluence={0.2}
        />
      </div>
      <div className="aurora-shade" />
      <div className="noise-layer" />
      <nav className="navbar">
        <a href="#top" className="brand">
          PULSE<span>REALTIME</span>
        </a>
        <div className="nav-links">
          <a href="#stream">События</a>
          <a href="#services">Сервисы</a>
          <a href="#architecture">Архитектура</a>
        </div>
        <a href="http://localhost:5174/Flare-Studio/" className="back-link">
          Портфолио
        </a>
      </nav>

      <section id="top" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Realtime dashboard / WebSocket-ready UI</p>
          <h1>Панель мониторинга для живых событий и сервисов.</h1>
          <p className="lead">
            Операционный интерфейс для бизнеса, где поток событий, состояние
            сервисов, задержки и критичные уведомления остаются на одном экране.
          </p>
          <div className="hero-actions">
            <a href="#stream" className="button button-primary">Смотреть поток</a>
            <a href="#architecture" className="button button-secondary">Архитектура кейса</a>
          </div>
        </div>

        <div className="control-room">
          <div className="room-header">
            <span className="live-dot" />
            <span>Live operations</span>
            <b>online</b>
          </div>
          <div className="signal-grid">
            {stats.map(([label, value]) => (
              <article key={label}>
                <small>{label}</small>
                <strong>{value}</strong>
              </article>
            ))}
          </div>
          <div className="wave-panel">
            {[46, 72, 38, 90, 58, 66, 44, 82, 52, 74, 40, 88].map((height, index) => (
              <span key={index} style={{ "--height": `${height}%`, "--delay": `${index * 90}ms` }} />
            ))}
          </div>
        </div>
      </section>

      <section id="stream" className="dashboard-grid">
        <div className="stream-panel">
          <div className="section-heading">
            <p>Поток событий</p>
            <h2>Интерфейс обновляется в реальном времени</h2>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <article key={event.id} className={`event-card ${event.level}`}>
                <span>{event.time}</span>
                <div>
                  <strong>{event.title}</strong>
                  <small>{event.service}</small>
                </div>
                <b>{event.type}</b>
              </article>
            ))}
          </div>
        </div>

        <aside id="services" className="services-panel">
          <div className="section-heading">
            <p>Сервисы</p>
            <h2>Состояние системы</h2>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article key={service.name}>
                <div>
                  <strong>{service.name}</strong>
                  <small>{service.uptime} uptime</small>
                </div>
                <span>{service.status}</span>
                <div className="load-track">
                  <i style={{ width: `${service.load}%` }} />
                </div>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section id="architecture" className="architecture-section">
        <div className="section-heading">
          <p>Структура</p>
          <h2>Поток, сервисы и приоритеты</h2>
        </div>
        <div className="architecture-grid">
          {[
            ["Поток событий", "Новые операции появляются в ленте сразу и сохраняют ощущение живой диспетчерской."],
            ["Сервисные карточки", "Нагрузка, uptime и статус каждого узла вынесены в отдельные понятные блоки."],
            ["Приоритеты", "Предупреждения визуально отличаются от обычных действий и не теряются в списке."],
            ["Операционная панель", "Экран подходит для команды, которая каждый день следит за заказами, оплатами и синхронизацией."],
          ].map(([title, text]) => (
            <article key={title}>
              <span />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById("root")).render(<App />)
