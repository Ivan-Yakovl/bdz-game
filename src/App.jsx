import React, { useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Shield, Bug, PhoneCall, Wrench, Brain, Filter } from "lucide-react";

const fullMatrix = [
  { attack: "Эксплуатация REST API", patch: 6, training: 18, waf: 3 },
  { attack: "Социальная инженерия", patch: 15, training: 3, waf: 12 },
];

const reducedMatrix = [
  { attack: "Эксплуатация REST API", training: 18, waf: 3 },
  { attack: "Социальная инженерия", training: 3, waf: 12 },
];

const brownRobinsonData = [
  { k: 1, lower: 3.0, upper: 12.0, estimate: 7.5 },
  { k: 2, lower: 7.5, upper: 12.0, estimate: 9.75 },
  { k: 3, lower: 8.0, upper: 9.0, estimate: 8.5 },
  { k: 4, lower: 6.75, upper: 10.5, estimate: 8.625 },
  { k: 5, lower: 8.4, upper: 9.0, estimate: 8.7 },
  { k: 6, lower: 7.5, upper: 9.0, estimate: 8.25 },
  { k: 7, lower: 8.143, upper: 9.429, estimate: 8.786 },
  { k: 8, lower: 8.625, upper: 8.625, estimate: 8.625 },
  { k: 9, lower: 8.0, upper: 9.0, estimate: 8.5 },
  { k: 10, lower: 8.4, upper: 9.3, estimate: 8.85 },
  { k: 11, lower: 8.455, upper: 8.727, estimate: 8.591 },
  { k: 12, lower: 8.0, upper: 9.25, estimate: 8.625 },
];

const strategyA = [
  { name: "API", value: 37.5 },
  { name: "Соц. инженерия", value: 62.5 },
];

const strategyB = [
  { name: "Тренинг", value: 37.5 },
  { name: "WAF", value: 62.5 },
  { name: "Патч API", value: 0 },
];

const buttonStyle = {
    width: "100%",
    textAlign: "left",
    padding: "12px 16px",
    borderRadius: 16,
    border: "1px solid #94a3b8",
    background: "#e2e8f0",
    color: "#0f172a",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)",
};

const activeButtonStyle = {
  ...buttonStyle,
  background: "#0f172a",
  color: "white",
  border: "1px solid #0f172a",
};

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 24,
        boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
        border: "1px solid #e2e8f0",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div style={{ width: "100%", height: 10, background: "#e2e8f0", borderRadius: 999 }}>
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          background: "#0f172a",
          borderRadius: 999,
          transition: "width 0.3s ease",
        }}
      />
    </div>
  );
}

function MatrixTable({ headers, rows }) {
  return (
    <div style={{ overflowX: "auto", border: "1px solid #e2e8f0", borderRadius: 20 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead style={{ background: "#f8fafc" }}>
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                style={{ borderBottom: "1px solid #e2e8f0", padding: "12px 16px", textAlign: "left", fontWeight: 700 }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} style={{ background: idx % 2 === 0 ? "white" : "#f8fafc" }}>
              {row.map((cell, j) => (
                <td key={j} style={{ borderBottom: "1px solid #e2e8f0", padding: "12px 16px" }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionTitle({ children }) {
    return <h2 style={{ fontSize: 24, fontWeight: 800, margin: 0, color: "#0f172a" }}>{children}</h2>;
}

function Badge({ children, variant = "default" }) {
  const styles = {
    default: { background: "#0f172a", color: "white", border: "1px solid #0f172a" },
    secondary: { background: "#e2e8f0", color: "#0f172a", border: "1px solid #cbd5e1" },
    outline: { background: "white", color: "#0f172a", border: "1px solid #cbd5e1" },
  };
  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 12px",
        borderRadius: 12,
        fontSize: 14,
        fontWeight: 600,
        ...styles[variant],
      }}
    >
      {children}
    </span>
  );
}

export default function App() {
  const [active, setActive] = useState("statement");

  const graphLines = useMemo(
    () => [
      { p: 0, training: 3, waf: 12 },
      { p: 0.125, training: 4.875, waf: 10.875 },
      { p: 0.25, training: 6.75, waf: 9.75 },
      { p: 0.375, training: 8.625, waf: 8.625 },
      { p: 0.5, training: 10.5, waf: 7.5 },
      { p: 0.625, training: 12.375, waf: 6.375 },
      { p: 0.75, training: 14.25, waf: 5.25 },
      { p: 0.875, training: 16.125, waf: 4.125 },
      { p: 1, training: 18, waf: 3 },
    ],
    []
  );

  const renderContent = () => {
    if (active === "statement") {
      return (
        <Card>
          <div style={{ padding: 24 }}>
            <SectionTitle>1. Вербальная постановка → матрица игры</SectionTitle>
            <div style={{ marginTop: 16, color: "#334155", fontSize: 15, lineHeight: 1.8 }}>
              <p><b>Игрок A</b> — внешние пентестеры. Они выбирают один из двух векторов атаки: эксплуатация REST API или социальная инженерия.</p>
              <p><b>Игрок B</b> — служба ИБ. Она выбирает одну защитную меру: аварийный патч API, тренинг сотрудников или ужесточение WAF.</p>
              <p>Выигрыш игрока A — число систем с повышенными привилегиями, к которым удалось получить доступ.</p>
              <MatrixTable
                headers={["Атака / Защита", "Патч API", "Тренинг", "WAF"]}
                rows={fullMatrix.map((r) => [r.attack, r.patch, r.training, r.waf])}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 16 }}>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16 }}><PhoneCall size={18} style={{ marginBottom: 8 }} />API при патче даёт 6 систем, потому что основной вектор частично закрыт.</div>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16 }}><Brain size={18} style={{ marginBottom: 8 }} />Социальная инженерия против обученных сотрудников даёт лишь 3 системы.</div>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16 }}><Filter size={18} style={{ marginBottom: 8 }} />WAF плохо помогает от телефонного фрода, зато хорошо режет API-атаку до 3 систем.</div>
              </div>
            </div>
          </div>
        </Card>
      );
    }

    if (active === "dominance") {
      return (
        <Card>
          <div style={{ padding: 24 }}>
            <SectionTitle>2. Анализ доминирования</SectionTitle>
            <div style={{ marginTop: 16, color: "#334155", fontSize: 15, lineHeight: 1.8 }}>
              <p>Сравним стратегии игрока B, который стремится <b>минимизировать</b> выигрыш A:</p>
              <ul>
                <li>Патч API: (6, 15)</li>
                <li>Тренинг: (18, 3)</li>
                <li>WAF: (3, 12)</li>
              </ul>
              <p>Стратегия <b>WAF</b> строго доминирует стратегию <b>Патч API</b>, потому что:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 18 }}>
                (3, 12) &lt; (6, 15)
              </div>
              <p>Во всех случаях WAF даёт пентестерам меньший выигрыш, чем патч API. Значит, столбец «Патч API» можно удалить.</p>
              <MatrixTable
                headers={["Атака / Защита", "Тренинг", "WAF"]}
                rows={reducedMatrix.map((r) => [r.attack, r.training, r.waf])}
              />
            </div>
          </div>
        </Card>
      );
    }

    if (active === "saddle") {
      return (
        <Card>
          <div style={{ padding: 24 }}>
            <SectionTitle>3. Проверка седловой точки</SectionTitle>
            <div style={{ marginTop: 16, color: "#334155", fontSize: 15, lineHeight: 1.8 }}>
              <p>Используем исходную матрицу:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 18 }}>
                A = [[6, 18, 3], [15, 3, 12]]
              </div>
              <p><b>Минимумы по строкам:</b></p>
              <ul>
                <li>Для API: min(6, 18, 3) = 3</li>
                <li>Для соц. инженерии: min(15, 3, 12) = 3</li>
              </ul>
              <p><b>Максимин:</b> max(3, 3) = 3</p>
              <p><b>Максимумы по столбцам:</b></p>
              <ul>
                <li>Патч API: max(6, 15) = 15</li>
                <li>Тренинг: max(18, 3) = 18</li>
                <li>WAF: max(3, 12) = 12</li>
              </ul>
              <p><b>Минимакс:</b> min(15, 18, 12) = 12</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontWeight: 700 }}>
                Так как 3 ≠ 12, седловой точки нет.
              </div>
            </div>
          </div>
        </Card>
      );
    }

    if (active === "graph") {
      return (
        <Card>
          <div style={{ padding: 24 }}>
            <SectionTitle>4. Графоаналитический метод</SectionTitle>
            <div style={{ marginTop: 16, color: "#334155", fontSize: 15, lineHeight: 1.8 }}>
              <p>После удаления доминируемого столбца получаем матрицу:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 18 }}>
                [[18, 3], [3, 12]]
              </div>
              <p>Пусть игрок A выбирает API с вероятностью <b>p</b>, а социальную инженерию — с вероятностью <b>1-p</b>.</p>
              <p>Тогда ожидаемый выигрыш A:</p>
              <ul>
                <li>Если B выбирает тренинг: y₁(p) = 18p + 3(1-p) = 3 + 15p</li>
                <li>Если B выбирает WAF: y₂(p) = 3p + 12(1-p) = 12 - 9p</li>
              </ul>
              <p>В оптимуме нижняя огибающая максимальна, то есть:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 18 }}>
                3 + 15p = 12 - 9p → 24p = 9 → p = 3/8
              </div>
              <p>Цена игры:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 18 }}>
                v = 3 + 15·(3/8) = 69/8 = 8.625
              </div>
              <div style={{ width: "100%", height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={graphLines}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="p" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="training" strokeWidth={3} />
                    <Line type="monotone" dataKey="waf" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p>Для игрока B, если q — вероятность тренинга, получаем:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 18 }}>
                18q + 3(1-q) = 3q + 12(1-q) → q = 3/8
              </div>
              <p>Итак:</p>
              <ul>
                <li>A*: (3/8, 5/8)</li>
                <li>B*: (0, 3/8, 5/8)</li>
              </ul>
            </div>
          </div>
        </Card>
      );
    }

    if (active === "simplex") {
      return (
        <Card>
          <div style={{ padding: 24 }}>
            <SectionTitle>5. Симплекс-метод / Линейное программирование</SectionTitle>
            <div style={{ marginTop: 16, color: "#334155", fontSize: 15, lineHeight: 1.8 }}>
              <p>Для игрока A после сокращения матрицы:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 15 }}>
                min z = x₁ + x₂
                <br />18x₁ + 3x₂ ≥ 1
                <br />3x₁ + 12x₂ ≥ 1
                <br />x₁, x₂ ≥ 0
              </div>
              <p>В оптимуме ограничения активны:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 15 }}>
                18x₁ + 3x₂ = 1
                <br />3x₁ + 12x₂ = 1
                <br />x₁ = 1/23, x₂ = 5/69
              </div>
              <p>Тогда:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 15 }}>
                z = x₁ + x₂ = 8/69
                <br />v = 1/z = 69/8
                <br />p₁ = x₁ / z = 3/8
                <br />p₂ = x₂ / z = 5/8
              </div>
              <p>Двойственная задача для игрока B даёт тот же результат:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 15 }}>
                max w = y₁ + y₂
                <br />18y₁ + 3y₂ ≤ 1
                <br />3y₁ + 12y₂ ≤ 1
                <br />y₁, y₂ ≥ 0
              </div>
              <p>Отсюда:</p>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, fontFamily: "monospace", fontSize: 15 }}>
                q = (3/8, 5/8)
              </div>
            </div>
          </div>
        </Card>
      );
    }

    return (
      <Card>
        <div style={{ padding: 24 }}>
          <SectionTitle>6. Метод Брауна–Робинсона</SectionTitle>
          <div style={{ marginTop: 16, color: "#334155", fontSize: 15, lineHeight: 1.8 }}>
            <p>Итерационный метод на сокращённой матрице показывает сходимость к цене игры 8.625.</p>
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={brownRobinsonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="k" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="lower" strokeWidth={3} />
                  <Line type="monotone" dataKey="upper" strokeWidth={3} />
                  <Line type="monotone" dataKey="estimate" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p>Уже к 8-й итерации оценки совпадают: lower = upper = 8.625.</p>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", padding: 24, fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 1920, margin: "0 auto", display: "grid", gap: 24 }}>
        <Card>
          <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 8, fontSize: 14, color: "#64748b" }}>
              Выполнил: Яковлев, группа Б24-517, МИФИ, 2026
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
              <div>
                <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800 , color: "#020617" }}>БДЗ по теории игр — вариант 19</h1>
                <p style={{ marginTop: 8, color: "#475569" }}>Кибербезопасность: пентест vs. патч-менеджмент</p>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Badge>Нулевая сумма</Badge>
                <Badge variant="secondary">2×3 → 2×2</Badge>
                <Badge variant="outline">Цена игры: 8.625</Badge>
              </div>
            </div>
          </div>
        </Card>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 3fr) minmax(320px, 1fr)", gap: 24 }}>
          <Card>
            <div style={{ padding: 24 }}>
              <SectionTitle>Краткий итог решения</SectionTitle>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 16 }}>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700, marginBottom: 8 }}><Bug size={16} /> Игрок A</div>
                  <p style={{ fontSize: 14, color: "#64748b" }}>Пентестеры максимизируют число захваченных систем.</p>
                  <div style={{ marginTop: 12, display: "grid", gap: 8, fontSize: 14 }}>
                    <div>API: <b>37.5%</b></div>
                    <ProgressBar value={37.5} />
                    <div>Соц. инженерия: <b>62.5%</b></div>
                    <ProgressBar value={62.5} />
                  </div>
                </div>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700, marginBottom: 8 }}><Shield size={16} /> Игрок B</div>
                  <p style={{ fontSize: 14, color: "#64748b" }}>Служба ИБ минимизирует число захваченных систем.</p>
                  <div style={{ marginTop: 12, display: "grid", gap: 8, fontSize: 14 }}>
                    <div>Тренинг: <b>37.5%</b></div>
                    <ProgressBar value={37.5} />
                    <div>WAF: <b>62.5%</b></div>
                    <ProgressBar value={62.5} />
                    <div>Патч API: <b>0%</b> <span style={{ color: "#64748b" }}>(доминируемая стратегия)</span></div>
                    <ProgressBar value={0} />
                  </div>
                </div>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 16 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700, marginBottom: 8 }}><Wrench size={16} /> Вывод</div>
                  <p style={{ fontSize: 14, color: "#64748b" }}>Оптимальная цена игры показывает ожидаемое число систем, доступ к которым получат пентестеры при оптимальном поведении сторон.</p>
                  <div style={{ marginTop: 16, fontSize: 28, fontWeight: 800 }}>v = 69/8 = 8.625</div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ padding: 24 }}>
              <SectionTitle>Навигация по этапам</SectionTitle>
              <div style={{ display: "grid", gap: 8, marginTop: 16 }}>
                {[
                  ["statement", "1. Постановка"],
                  ["dominance", "2. Доминирование"],
                  ["saddle", "3. Седловая точка"],
                  ["graph", "4. Графоаналитика"],
                  ["simplex", "5. Симплекс-метод"],
                  ["brown", "6. Браун–Робинсон"],
                ].map(([id, label]) => (
                  <button key={id} style={active === id ? activeButtonStyle : buttonStyle} onClick={() => setActive(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {renderContent()}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          <Card>
            <div style={{ padding: 24 }}>
              <SectionTitle>Оптимальная стратегия A</SectionTitle>
              <div style={{ width: "100%", height: 288, marginTop: 16 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={strategyA}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" radius={[12, 12, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ padding: 24 }}>
              <SectionTitle>Оптимальная стратегия B</SectionTitle>
              <div style={{ width: "100%", height: 288, marginTop: 16 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={strategyB}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" radius={[12, 12, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}