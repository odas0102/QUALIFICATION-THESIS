import { useState, useEffect, useRef } from "react";

const COLORS = {
  primary: "#185FA5",
  primaryLight: "#E6F1FB",
  success: "#3B6D11",
  successLight: "#EAF3DE",
  warning: "#854F0B",
  warningLight: "#FAEEDA",
  danger: "#A32D2D",
  dangerLight: "#FCEBEB",
  gray: "#5F5E5A",
  grayLight: "#F1EFE8",
  border: "rgba(0,0,0,0.12)",
};

const STATUS_CONFIG = {
  new: { label: "Нове", color: "#185FA5", bg: "#E6F1FB" },
  in_progress: { label: "В роботі", color: "#854F0B", bg: "#FAEEDA" },
  completed: { label: "Виконано", color: "#3B6D11", bg: "#EAF3DE" },
  problem: { label: "Проблема", color: "#A32D2D", bg: "#FCEBEB" },
  cancelled: { label: "Скасовано", color: "#5F5E5A", bg: "#F1EFE8" },
};

const initialOrders = [
  { id: "ORD-001", client: "ТОВ «Укртранс»", origin: "Київ", destination: "Варшава", cargo: "Електроніка", weight: 5200, status: "in_progress", carrier: "Петренко В.С.", price: 85000, cost: 62000, date: "2025-06-01", distance: 820 },
  { id: "ORD-002", client: "ФОП Іваненко", origin: "Дніпро", destination: "Берлін", cargo: "Меблі", weight: 8100, status: "new", carrier: "", price: 120000, cost: 0, date: "2025-06-03", distance: 1840 },
  { id: "ORD-003", client: "ТОВ «АгроЕкс»", origin: "Одеса", destination: "Стамбул", cargo: "Зернові", weight: 18000, status: "completed", carrier: "Коваль О.В.", price: 95000, cost: 68000, date: "2025-05-28", distance: 720 },
  { id: "ORD-004", client: "ПП «БудМат»", origin: "Харків", destination: "Львів", cargo: "Будматеріали", weight: 12000, status: "problem", carrier: "Сидоренко М.М.", price: 45000, cost: 38000, date: "2025-06-02", distance: 1200 },
  { id: "ORD-005", client: "ТОВ «ФармаЛогіс»", origin: "Львів", destination: "Краків", cargo: "Фармацевтика", weight: 1800, status: "in_progress", carrier: "Бондаренко Т.І.", price: 62000, cost: 44000, date: "2025-06-04", distance: 340 },
  { id: "ORD-006", client: "ТОВ «МеталТрейд»", origin: "Запоріжжя", destination: "Будапешт", cargo: "Металопрокат", weight: 22000, status: "new", carrier: "", price: 155000, cost: 0, date: "2025-06-05", distance: 1560 },
];

const initialCarriers = [
  { id: "C-001", name: "Петренко В.С.", truck: "MAN TGX 18.400", plate: "АА1234ВВ", capacity: 24000, rating: 4.8, phone: "+38 050 123-45-67", routes: ["UA-PL", "UA-DE", "UA-CZ"], ordersCompleted: 47 },
  { id: "C-002", name: "Коваль О.В.", truck: "Volvo FH 500", plate: "ВС5678КМ", capacity: 22000, rating: 4.6, phone: "+38 067 234-56-78", routes: ["UA-TR", "UA-RO", "UA-BG"], ordersCompleted: 31 },
  { id: "C-003", name: "Сидоренко М.М.", truck: "DAF XF 480", plate: "НН9012ОО", capacity: 20000, rating: 3.9, phone: "+38 073 345-67-89", routes: ["UA-UA"], ordersCompleted: 28 },
  { id: "C-004", name: "Бондаренко Т.І.", truck: "Mercedes Actros 1853", plate: "РР3456СТ", capacity: 24000, rating: 4.9, phone: "+38 063 456-78-90", routes: ["UA-PL", "UA-SK", "UA-HU"], ordersCompleted: 62 },
  { id: "C-005", name: "Мельник Н.П.", truck: "Scania R 450", plate: "УФ7890ХЦ", capacity: 22000, rating: 4.7, phone: "+38 098 567-89-01", routes: ["UA-IT", "UA-AT", "UA-CH"], ordersCompleted: 38 },
];

const ROUTE_POINTS = [
  { city: "Київ", lat: 50.45, lng: 30.52 },
  { city: "Дніпро", lat: 48.46, lng: 35.04 },
  { city: "Харків", lat: 50.0, lng: 36.23 },
  { city: "Одеса", lat: 46.47, lng: 30.73 },
  { city: "Львів", lat: 49.84, lng: 24.02 },
  { city: "Запоріжжя", lat: 47.84, lng: 35.14 },
  { city: "Варшава", lat: 52.23, lng: 21.01 },
  { city: "Берлін", lat: 52.52, lng: 13.40 },
  { city: "Краків", lat: 50.06, lng: 19.94 },
  { city: "Будапешт", lat: 47.50, lng: 19.04 },
  { city: "Стамбул", lat: 41.01, lng: 28.97 },
];

function Badge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.new;
  return (
    <span style={{ background: cfg.bg, color: cfg.color, borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" }}>
      {cfg.label}
    </span>
  );
}

function StatCard({ icon, label, value, sub, color }) {
  return (
    <div style={{ background: "var(--color-background-secondary, #f8f8f6)", borderRadius: 10, padding: "14px 16px", flex: 1, minWidth: 130 }}>
      <div style={{ fontSize: 13, color: "var(--color-text-secondary, #888)", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
        <i className={`ti ${icon}`} style={{ fontSize: 15, color: color || COLORS.primary }} aria-hidden="true" />
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, color: color || "var(--color-text-primary, #1a1a1a)" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--color-text-secondary, #888)", marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "var(--color-background-primary, #fff)", borderRadius: 14, padding: "24px 28px", width: "min(600px, 95vw)", maxHeight: "85vh", overflowY: "auto", border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 500 }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--color-text-secondary, #888)", lineHeight: 1 }}>
            <i className="ti ti-x" aria-label="Закрити" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 13, color: "var(--color-text-secondary, #888)", display: "block", marginBottom: 5 }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "8px 11px", border: "0.5px solid var(--color-border-secondary, rgba(0,0,0,0.2))",
  borderRadius: 8, fontSize: 14, background: "var(--color-background-primary, #fff)",
  color: "var(--color-text-primary, #1a1a1a)", boxSizing: "border-box",
};

// ─── TABS ───────────────────────────────────────────────────────────────────

function Dashboard({ orders, carriers }) {
  const revenue = orders.filter(o => o.status === "completed").reduce((s, o) => s + o.price, 0);
  const profit = orders.filter(o => o.status === "completed").reduce((s, o) => s + (o.price - o.cost), 0);
  const active = orders.filter(o => o.status === "in_progress").length;
  const problems = orders.filter(o => o.status === "problem").length;

  const byStatus = Object.keys(STATUS_CONFIG).map(k => ({
    key: k, label: STATUS_CONFIG[k].label, color: STATUS_CONFIG[k].color, bg: STATUS_CONFIG[k].bg,
    count: orders.filter(o => o.status === k).length,
  }));

  const recentOrders = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
        <StatCard icon="ti-file-text" label="Всього замовлень" value={orders.length} sub={`${active} активних`} />
        <StatCard icon="ti-currency-hryvnia" label="Виручка (виконані)" value={`₴${(revenue / 1000).toFixed(0)}K`} color={COLORS.success} />
        <StatCard icon="ti-trending-up" label="Прибуток" value={`₴${(profit / 1000).toFixed(0)}K`} sub={`Маржа ${revenue ? Math.round(profit / revenue * 100) : 0}%`} color={COLORS.primary} />
        <StatCard icon="ti-truck" label="Перевізників" value={carriers.length} sub="в базі" />
        {problems > 0 && <StatCard icon="ti-alert-triangle" label="Проблеми" value={problems} color={COLORS.danger} />}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "var(--color-background-primary, #fff)", border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))", borderRadius: 12, padding: "16px 20px" }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 500, color: "var(--color-text-secondary, #888)" }}>Статус замовлень</h3>
          {byStatus.map(s => (
            <div key={s.key} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 28, height: 8, borderRadius: 4, background: s.bg, border: `1px solid ${s.color}` }} />
              <span style={{ fontSize: 14, flex: 1 }}>{s.label}</span>
              <span style={{ fontSize: 14, fontWeight: 500, color: s.color }}>{s.count}</span>
              <div style={{ width: 60, height: 6, background: "var(--color-background-secondary, #f0f0ee)", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${orders.length ? Math.round(s.count / orders.length * 100) : 0}%`, height: "100%", background: s.color, borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "var(--color-background-primary, #fff)", border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))", borderRadius: 12, padding: "16px 20px" }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 500, color: "var(--color-text-secondary, #888)" }}>Останні замовлення</h3>
          {recentOrders.map(o => (
            <div key={o.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 13 }}>
              <span style={{ color: "var(--color-text-secondary, #888)", minWidth: 72 }}>{o.id}</span>
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.client}</span>
              <Badge status={o.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Orders({ orders, setOrders, carriers }) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editOrder, setEditOrder] = useState(null);
  const [form, setForm] = useState({});

  const filtered = orders.filter(o => {
    const matchSearch = !search || [o.id, o.client, o.origin, o.destination, o.cargo].some(f => f.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = filterStatus === "all" || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  function openNew() {
    setEditOrder(null);
    setForm({ client: "", origin: "", destination: "", cargo: "", weight: "", status: "new", carrier: "", price: "", cost: "", date: new Date().toISOString().split("T")[0], distance: "" });
    setShowModal(true);
  }

  function openEdit(o) {
    setEditOrder(o);
    setForm({ ...o });
    setShowModal(true);
  }

  function saveOrder() {
    if (!form.client || !form.origin || !form.destination) return;
    if (editOrder) {
      setOrders(orders.map(o => o.id === editOrder.id ? { ...form, id: editOrder.id } : o));
    } else {
      const id = `ORD-${String(orders.length + 1).padStart(3, "0")}`;
      setOrders([...orders, { ...form, id, weight: +form.weight || 0, price: +form.price || 0, cost: +form.cost || 0, distance: +form.distance || 0 }]);
    }
    setShowModal(false);
  }

  function deleteOrder(id) {
    if (confirm("Видалити замовлення?")) setOrders(orders.filter(o => o.id !== id));
  }

  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Пошук замовлень..." style={{ ...inputStyle, width: 240, flex: "none" }} />
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ ...inputStyle, width: 160, flex: "none" }}>
          <option value="all">Всі статуси</option>
          {Object.entries(STATUS_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
        <button onClick={openNew} style={{ marginLeft: "auto", background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <i className="ti ti-plus" aria-hidden="true" /> Нове замовлення
        </button>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "0.5px solid var(--color-border-secondary, rgba(0,0,0,0.15))" }}>
              {["ID", "Клієнт", "Маршрут", "Вантаж", "Вага, кг", "Перевізник", "Ціна, ₴", "Статус", "Дії"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--color-text-secondary, #888)", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id} style={{ borderBottom: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.07))" }}>
                <td style={{ padding: "9px 10px", color: COLORS.primary, fontWeight: 500 }}>{o.id}</td>
                <td style={{ padding: "9px 10px", maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.client}</td>
                <td style={{ padding: "9px 10px", whiteSpace: "nowrap" }}>
                  <span>{o.origin}</span>
                  <i className="ti ti-arrow-right" style={{ fontSize: 13, margin: "0 4px", color: "var(--color-text-secondary, #888)" }} aria-hidden="true" />
                  <span>{o.destination}</span>
                </td>
                <td style={{ padding: "9px 10px" }}>{o.cargo}</td>
                <td style={{ padding: "9px 10px" }}>{o.weight.toLocaleString()}</td>
                <td style={{ padding: "9px 10px", color: o.carrier ? "var(--color-text-primary, #1a1a1a)" : "var(--color-text-secondary, #888)" }}>{o.carrier || "—"}</td>
                <td style={{ padding: "9px 10px", fontWeight: 500 }}>{o.price ? `₴${o.price.toLocaleString()}` : "—"}</td>
                <td style={{ padding: "9px 10px" }}><Badge status={o.status} /></td>
                <td style={{ padding: "9px 10px", whiteSpace: "nowrap" }}>
                  <button onClick={() => openEdit(o)} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.primary, padding: "2px 6px", fontSize: 15 }} title="Редагувати">
                    <i className="ti ti-edit" aria-label="Редагувати" />
                  </button>
                  <button onClick={() => deleteOrder(o.id)} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.danger, padding: "2px 6px", fontSize: 15 }} title="Видалити">
                    <i className="ti ti-trash" aria-label="Видалити" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "32px", color: "var(--color-text-secondary, #888)", fontSize: 14 }}>
            Замовлень не знайдено
          </div>
        )}
      </div>

      {showModal && (
        <Modal title={editOrder ? `Редагувати ${editOrder.id}` : "Нове замовлення"} onClose={() => setShowModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <FormField label="Клієнт *">
              <input value={form.client || ""} onChange={e => setForm({ ...form, client: e.target.value })} style={inputStyle} placeholder="Назва клієнта" />
            </FormField>
            <FormField label="Дата">
              <input type="date" value={form.date || ""} onChange={e => setForm({ ...form, date: e.target.value })} style={inputStyle} />
            </FormField>
            <FormField label="Звідки *">
              <input value={form.origin || ""} onChange={e => setForm({ ...form, origin: e.target.value })} style={inputStyle} placeholder="Місто відправлення" />
            </FormField>
            <FormField label="Куди *">
              <input value={form.destination || ""} onChange={e => setForm({ ...form, destination: e.target.value })} style={inputStyle} placeholder="Місто призначення" />
            </FormField>
            <FormField label="Вантаж">
              <input value={form.cargo || ""} onChange={e => setForm({ ...form, cargo: e.target.value })} style={inputStyle} placeholder="Тип вантажу" />
            </FormField>
            <FormField label="Вага (кг)">
              <input type="number" value={form.weight || ""} onChange={e => setForm({ ...form, weight: e.target.value })} style={inputStyle} placeholder="Вага в кг" />
            </FormField>
            <FormField label="Ціна (₴)">
              <input type="number" value={form.price || ""} onChange={e => setForm({ ...form, price: e.target.value })} style={inputStyle} placeholder="Вартість послуги" />
            </FormField>
            <FormField label="Собівартість (₴)">
              <input type="number" value={form.cost || ""} onChange={e => setForm({ ...form, cost: e.target.value })} style={inputStyle} placeholder="Витрати" />
            </FormField>
            <FormField label="Відстань (км)">
              <input type="number" value={form.distance || ""} onChange={e => setForm({ ...form, distance: e.target.value })} style={inputStyle} placeholder="км" />
            </FormField>
            <FormField label="Перевізник">
              <select value={form.carrier || ""} onChange={e => setForm({ ...form, carrier: e.target.value })} style={inputStyle}>
                <option value="">— не призначено —</option>
                {carriers.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </FormField>
            <FormField label="Статус">
              <select value={form.status || "new"} onChange={e => setForm({ ...form, status: e.target.value })} style={inputStyle}>
                {Object.entries(STATUS_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </FormField>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <button onClick={() => setShowModal(false)} style={{ ...inputStyle, width: "auto", cursor: "pointer" }}>Скасувати</button>
            <button onClick={saveOrder} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "9px 22px", fontSize: 14, cursor: "pointer", fontWeight: 500 }}>Зберегти</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Carriers({ carriers, setCarriers, orders }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});

  function openNew() {
    setForm({ name: "", truck: "", plate: "", capacity: "", rating: "5.0", phone: "", routes: "" });
    setShowModal(true);
  }

  function save() {
    if (!form.name || !form.truck) return;
    const id = `C-${String(carriers.length + 1).padStart(3, "0")}`;
    setCarriers([...carriers, { ...form, id, capacity: +form.capacity || 0, rating: +form.rating || 5, ordersCompleted: 0, routes: (form.routes || "").split(",").map(s => s.trim()).filter(Boolean) }]);
    setShowModal(false);
  }

  function deleteCarrier(id) {
    if (confirm("Видалити перевізника?")) setCarriers(carriers.filter(c => c.id !== id));
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <button onClick={openNew} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <i className="ti ti-plus" aria-hidden="true" /> Додати перевізника
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {carriers.map(c => {
          const cOrders = orders.filter(o => o.carrier === c.name);
          const active = cOrders.filter(o => o.status === "in_progress").length;
          return (
            <div key={c.id} style={{ background: "var(--color-background-primary, #fff)", border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))", borderRadius: 12, padding: "16px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 15 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-secondary, #888)" }}>{c.id}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, background: COLORS.warningLight, color: COLORS.warning, borderRadius: 8, padding: "3px 10px", fontSize: 13, height: "fit-content" }}>
                  <i className="ti ti-star" style={{ fontSize: 13 }} aria-hidden="true" />
                  {c.rating.toFixed(1)}
                </div>
              </div>
              <div style={{ fontSize: 13, color: "var(--color-text-secondary, #888)", marginBottom: 6 }}>
                <i className="ti ti-truck" style={{ fontSize: 14, verticalAlign: -2, marginRight: 5 }} aria-hidden="true" />
                {c.truck} · {c.plate}
              </div>
              <div style={{ fontSize: 13, marginBottom: 6 }}>
                <i className="ti ti-weight" style={{ fontSize: 14, verticalAlign: -2, marginRight: 5, color: "var(--color-text-secondary, #888)" }} aria-hidden="true" />
                До {c.capacity.toLocaleString()} кг
              </div>
              <div style={{ fontSize: 13, marginBottom: 6 }}>
                <i className="ti ti-phone" style={{ fontSize: 14, verticalAlign: -2, marginRight: 5, color: "var(--color-text-secondary, #888)" }} aria-hidden="true" />
                {c.phone}
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
                {c.routes.map(r => (
                  <span key={r} style={{ background: COLORS.primaryLight, color: COLORS.primary, borderRadius: 6, padding: "1px 8px", fontSize: 11 }}>{r}</span>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.08))", paddingTop: 10, marginTop: 8 }}>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary, #888)" }}>
                  Виконано: <b>{c.ordersCompleted}</b> · Активних: <b style={{ color: active ? COLORS.primary : "inherit" }}>{active}</b>
                </span>
                <button onClick={() => deleteCarrier(c.id)} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.danger, fontSize: 15 }} title="Видалити">
                  <i className="ti ti-trash" aria-label="Видалити" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <Modal title="Новий перевізник" onClose={() => setShowModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <FormField label="ПІБ / Назва *">
              <input value={form.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} />
            </FormField>
            <FormField label="Телефон">
              <input value={form.phone || ""} onChange={e => setForm({ ...form, phone: e.target.value })} style={inputStyle} placeholder="+38 0XX XXX-XX-XX" />
            </FormField>
            <FormField label="Марка ТЗ *">
              <input value={form.truck || ""} onChange={e => setForm({ ...form, truck: e.target.value })} style={inputStyle} placeholder="Volvo FH 500" />
            </FormField>
            <FormField label="Держномер">
              <input value={form.plate || ""} onChange={e => setForm({ ...form, plate: e.target.value })} style={inputStyle} placeholder="АА0000ВВ" />
            </FormField>
            <FormField label="Вантажопідйомність (кг)">
              <input type="number" value={form.capacity || ""} onChange={e => setForm({ ...form, capacity: e.target.value })} style={inputStyle} />
            </FormField>
            <FormField label="Рейтинг">
              <input type="number" min="1" max="5" step="0.1" value={form.rating || "5.0"} onChange={e => setForm({ ...form, rating: e.target.value })} style={inputStyle} />
            </FormField>
          </div>
          <FormField label="Напрямки (через кому, напр. UA-PL, UA-DE)">
            <input value={form.routes || ""} onChange={e => setForm({ ...form, routes: e.target.value })} style={inputStyle} placeholder="UA-PL, UA-DE" />
          </FormField>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 16 }}>
            <button onClick={() => setShowModal(false)} style={{ ...inputStyle, width: "auto", cursor: "pointer" }}>Скасувати</button>
            <button onClick={save} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "9px 22px", fontSize: 14, cursor: "pointer" }}>Зберегти</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function RouteMap({ orders }) {
  const canvasRef = useRef(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const W = 660, H = 360;

  function latLngToXY(lat, lng) {
    const minLat = 40, maxLat = 54, minLng = 12, maxLng = 37;
    const x = Math.round((lng - minLng) / (maxLng - minLng) * (W - 60)) + 30;
    const y = Math.round((maxLat - lat) / (maxLat - minLat) * (H - 50)) + 25;
    return [x, y];
  }

  function getPoint(city) {
    return ROUTE_POINTS.find(p => p.city.toLowerCase().includes(city.toLowerCase()) || city.toLowerCase().includes(p.city.toLowerCase()));
  }

  const displayOrders = selectedOrder ? [selectedOrder] : orders.filter(o => o.status === "in_progress");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "rgba(24,95,165,0.04)";
    ctx.roundRect(0, 0, W, H, 8);
    ctx.fill();

    ROUTE_POINTS.forEach(p => {
      const [x, y] = latLngToXY(p.lat, p.lng);
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#B5D4F4";
      ctx.strokeStyle = "#185FA5";
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0C447C";
      ctx.font = "11px sans-serif";
      ctx.fillText(p.city, x + 7, y + 4);
    });

    displayOrders.forEach((o, i) => {
      const from = getPoint(o.origin);
      const to = getPoint(o.destination);
      if (!from || !to) return;
      const [x1, y1] = latLngToXY(from.lat, from.lng);
      const [x2, y2] = latLngToXY(to.lat, to.lng);
      const colors = [STATUS_CONFIG[o.status]?.color || COLORS.primary];

      ctx.beginPath();
      const cx = (x1 + x2) / 2, cy = Math.min(y1, y2) - 30;
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.strokeStyle = STATUS_CONFIG[o.status]?.color || COLORS.primary;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      const angle = Math.atan2(y2 - cy, x2 - cx);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 10 * Math.cos(angle - 0.4), y2 - 10 * Math.sin(angle - 0.4));
      ctx.lineTo(x2 - 10 * Math.cos(angle + 0.4), y2 - 10 * Math.sin(angle + 0.4));
      ctx.closePath();
      ctx.fillStyle = STATUS_CONFIG[o.status]?.color || COLORS.primary;
      ctx.fill();

      const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 15;
      ctx.fillStyle = STATUS_CONFIG[o.status]?.bg || COLORS.primaryLight;
      ctx.strokeStyle = STATUS_CONFIG[o.status]?.color || COLORS.primary;
      ctx.lineWidth = 0.5;
      const label = o.id;
      ctx.font = "bold 11px sans-serif";
      const tw = ctx.measureText(label).width;
      ctx.beginPath();
      ctx.roundRect(mx - tw / 2 - 5, my - 9, tw + 10, 17, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = STATUS_CONFIG[o.status]?.color || COLORS.primary;
      ctx.fillText(label, mx - tw / 2, my + 4);
    });
  }, [selectedOrder, orders]);

  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "var(--color-text-secondary, #888)" }}>Фільтр маршруту:</span>
        <button onClick={() => setSelectedOrder(null)} style={{ background: selectedOrder ? "none" : COLORS.primaryLight, color: COLORS.primary, border: `0.5px solid ${COLORS.primary}`, borderRadius: 7, padding: "5px 12px", fontSize: 13, cursor: "pointer" }}>Активні рейси</button>
        {orders.map(o => (
          <button key={o.id} onClick={() => setSelectedOrder(selectedOrder?.id === o.id ? null : o)}
            style={{ background: selectedOrder?.id === o.id ? STATUS_CONFIG[o.status]?.bg : "none", color: STATUS_CONFIG[o.status]?.color, border: `0.5px solid ${STATUS_CONFIG[o.status]?.color}`, borderRadius: 7, padding: "5px 12px", fontSize: 13, cursor: "pointer" }}>
            {o.id}
          </button>
        ))}
      </div>
      <div style={{ border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))", borderRadius: 10, overflow: "hidden" }}>
        <canvas ref={canvasRef} width={W} height={H} style={{ display: "block", width: "100%", height: "auto" }} />
      </div>
      {selectedOrder && (
        <div style={{ marginTop: 14, background: "var(--color-background-secondary, #f8f8f6)", borderRadius: 10, padding: "14px 16px", fontSize: 13 }}>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <span><b>Маршрут:</b> {selectedOrder.origin} → {selectedOrder.destination}</span>
            <span><b>Вантаж:</b> {selectedOrder.cargo} ({selectedOrder.weight.toLocaleString()} кг)</span>
            <span><b>Перевізник:</b> {selectedOrder.carrier || "—"}</span>
            <span><b>Відстань:</b> {selectedOrder.distance ? `${selectedOrder.distance} км` : "—"}</span>
            <span><b>Статус:</b> <Badge status={selectedOrder.status} /></span>
          </div>
        </div>
      )}
    </div>
  );
}

function Analytics({ orders }) {
  const completed = orders.filter(o => o.status === "completed");
  const totalRevenue = completed.reduce((s, o) => s + o.price, 0);
  const totalCost = completed.reduce((s, o) => s + o.cost, 0);
  const totalProfit = totalRevenue - totalCost;
  const margin = totalRevenue ? Math.round(totalProfit / totalRevenue * 100) : 0;
  const avgDistance = completed.length ? Math.round(completed.reduce((s, o) => s + (o.distance || 0), 0) / completed.length) : 0;
  const totalWeight = orders.reduce((s, o) => s + o.weight, 0);

  const byStatus = Object.entries(STATUS_CONFIG).map(([k, v]) => ({
    label: v.label, count: orders.filter(o => o.status === k).length, color: v.color, bg: v.bg,
  })).filter(s => s.count > 0);

  const topClients = Object.values(
    completed.reduce((acc, o) => {
      if (!acc[o.client]) acc[o.client] = { name: o.client, revenue: 0, count: 0 };
      acc[o.client].revenue += o.price;
      acc[o.client].count++;
      return acc;
    }, {})
  ).sort((a, b) => b.revenue - a.revenue).slice(0, 5);

  const maxRevenue = topClients[0]?.revenue || 1;

  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
        <StatCard icon="ti-currency-hryvnia" label="Загальна виручка" value={`₴${(totalRevenue / 1000).toFixed(0)}K`} color={COLORS.success} />
        <StatCard icon="ti-arrow-bar-up" label="Прибуток" value={`₴${(totalProfit / 1000).toFixed(0)}K`} sub={`Маржа ${margin}%`} color={COLORS.primary} />
        <StatCard icon="ti-receipt" label="Виконано рейсів" value={completed.length} sub={`з ${orders.length} всього`} />
        <StatCard icon="ti-route" label="Середня відстань" value={`${avgDistance} км`} />
        <StatCard icon="ti-packages" label="Загальна вага" value={`${(totalWeight / 1000).toFixed(1)}т`} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "var(--color-background-primary, #fff)", border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))", borderRadius: 12, padding: "16px 20px" }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 500, color: "var(--color-text-secondary, #888)" }}>Розподіл за статусом</h3>
          {byStatus.map(s => (
            <div key={s.label} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
                <span>{s.label}</span>
                <span style={{ fontWeight: 500 }}>{s.count} ({Math.round(s.count / orders.length * 100)}%)</span>
              </div>
              <div style={{ height: 8, background: "var(--color-background-secondary, #f0f0ee)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${Math.round(s.count / orders.length * 100)}%`, height: "100%", background: s.color, borderRadius: 4, transition: "width 0.5s" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "var(--color-background-primary, #fff)", border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))", borderRadius: 12, padding: "16px 20px" }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 500, color: "var(--color-text-secondary, #888)" }}>Топ-клієнти за виручкою</h3>
          {topClients.length === 0 && <p style={{ color: "var(--color-text-secondary, #888)", fontSize: 13 }}>Немає завершених замовлень</p>}
          {topClients.map((c, i) => (
            <div key={c.name} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 160 }}>{c.name}</span>
                <span style={{ fontWeight: 500, color: COLORS.primary }}>₴{(c.revenue / 1000).toFixed(0)}K</span>
              </div>
              <div style={{ height: 7, background: "var(--color-background-secondary, #f0f0ee)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${Math.round(c.revenue / maxRevenue * 100)}%`, height: "100%", background: `hsl(210,${70 - i * 10}%,${45 + i * 5}%)`, borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "var(--color-background-primary, #fff)", border: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))", borderRadius: 12, padding: "16px 20px", gridColumn: "1 / -1" }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 500, color: "var(--color-text-secondary, #888)" }}>Фінансовий підсумок виконаних замовлень</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "0.5px solid var(--color-border-secondary, rgba(0,0,0,0.15))" }}>
                  {["ID", "Клієнт", "Маршрут", "Виручка, ₴", "Витрати, ₴", "Прибуток, ₴", "Маржа"].map(h => (
                    <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--color-text-secondary, #888)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {completed.map(o => {
                  const p = o.price - o.cost;
                  const m = o.price ? Math.round(p / o.price * 100) : 0;
                  return (
                    <tr key={o.id} style={{ borderBottom: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.07))" }}>
                      <td style={{ padding: "8px 10px", color: COLORS.primary, fontWeight: 500 }}>{o.id}</td>
                      <td style={{ padding: "8px 10px", maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.client}</td>
                      <td style={{ padding: "8px 10px", whiteSpace: "nowrap" }}>{o.origin} → {o.destination}</td>
                      <td style={{ padding: "8px 10px" }}>₴{o.price.toLocaleString()}</td>
                      <td style={{ padding: "8px 10px", color: COLORS.danger }}>₴{o.cost.toLocaleString()}</td>
                      <td style={{ padding: "8px 10px", color: p >= 0 ? COLORS.success : COLORS.danger, fontWeight: 500 }}>₴{p.toLocaleString()}</td>
                      <td style={{ padding: "8px 10px" }}>
                        <span style={{ background: m >= 20 ? COLORS.successLight : m >= 10 ? COLORS.warningLight : COLORS.dangerLight, color: m >= 20 ? COLORS.success : m >= 10 ? COLORS.warning : COLORS.danger, borderRadius: 6, padding: "2px 8px", fontSize: 12 }}>{m}%</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

const TABS = [
  { id: "dashboard", icon: "ti-layout-dashboard", label: "Панель" },
  { id: "orders", icon: "ti-file-text", label: "Замовлення" },
  { id: "routes", icon: "ti-map-2", label: "Маршрути" },
  { id: "carriers", icon: "ti-truck", label: "Перевізники" },
  { id: "analytics", icon: "ti-chart-bar", label: "Аналітика" },
];

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [orders, setOrders] = useState(initialOrders);
  const [carriers, setCarriers] = useState(initialCarriers);

  return (
    <div style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", minHeight: "100vh", background: "var(--color-background-tertiary, #f5f5f3)" }}>
      <h2 className="sr-only">Система управління логістикою — LogiFlow</h2>

      <div style={{ background: "var(--color-background-primary, #fff)", borderBottom: "0.5px solid var(--color-border-secondary, rgba(0,0,0,0.15))", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginRight: 28, paddingRight: 28, borderRight: "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.1))" }}>
            <div style={{ width: 30, height: 30, background: COLORS.primary, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <i className="ti ti-truck" style={{ fontSize: 17, color: "#fff" }} aria-hidden="true" />
            </div>
            <span style={{ fontWeight: 500, fontSize: 15 }}>LogiFlow</span>
          </div>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "14px 14px", fontSize: 13, display: "flex", alignItems: "center", gap: 6, borderBottom: tab === t.id ? `2px solid ${COLORS.primary}` : "2px solid transparent", color: tab === t.id ? COLORS.primary : "var(--color-text-secondary, #888)", fontWeight: tab === t.id ? 500 : 400, transition: "color 0.15s" }}>
              <i className={`ti ${t.icon}`} style={{ fontSize: 15 }} aria-hidden="true" />
              {t.label}
            </button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 500, color: COLORS.primary }}>ДМ</div>
            <span style={{ fontSize: 13, color: "var(--color-text-secondary, #888)" }}>Диспетчер</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 24px" }}>
        <div style={{ marginBottom: 16 }}>
          <h1 style={{ margin: 0, fontSize: 19, fontWeight: 500 }}>
            {TABS.find(t => t.id === tab)?.label}
          </h1>
        </div>

        {tab === "dashboard" && <Dashboard orders={orders} carriers={carriers} />}
        {tab === "orders" && <Orders orders={orders} setOrders={setOrders} carriers={carriers} />}
        {tab === "routes" && <RouteMap orders={orders} />}
        {tab === "carriers" && <Carriers carriers={carriers} setCarriers={setCarriers} orders={orders} />}
        {tab === "analytics" && <Analytics orders={orders} />}
      </div>
    </div>
  );
}
