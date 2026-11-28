'use client';

import { useMemo, useState } from 'react';
import { ORDER_STATUSES } from '../../lib/data';
import { formatBDT } from '../../lib/pricing';
import { getOrderStore, Order } from '../../lib/store';

export default function AdminPage() {
  const store = useMemo(() => getOrderStore(), []);
  const [orders, setOrders] = useState<Order[]>(() => store.listOrders());
  const [languages, setLanguages] = useState(() => store.listLanguages());
  const [search, setSearch] = useState('');

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  }

  function refresh() {
    setOrders(store.listOrders());
    setLanguages(store.listLanguages());
  }

  function changeStatus(code: string, status: string) {
    store.updateStatus(code, status as Order['status']);
    refresh();
  }

  function updateLanguage(id: string, patch: Partial<{ greeting: string; salutation: string; signOff: string; offered: boolean }>) {
    const next = languages.map((l) => (l.id === id ? { ...l, ...patch } : l));
    setLanguages(next);
    store.saveLanguages(next);
  }

  const filtered = orders.filter((o) =>
    !search.trim() ||
    o.trackingCode.toLowerCase().includes(search.toLowerCase()) ||
    o.recipientName.toLowerCase().includes(search.toLowerCase()) ||
    o.senderName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <h1>Admin — Orders</h1>
      <p>This is the admin panel. Orders are stored in this browser in the standalone version (localStorage). To share orders across devices, add the Postgres database — see README.</p>
      <p><button type="button" onClick={logout}>Sign out</button></p>

      <section>
        <h2>Orders ({orders.length})</h2>
        <div className="field">
          <label htmlFor="search">Search by code or name</label>
          <input id="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="CTH-… or a name" />
        </div>
        {filtered.length === 0 && <p>No orders yet. Place a test order in the <a href="/studio">Letter Studio</a>.</p>}
        {filtered.map((o) => (
          <div className="card" key={o.trackingCode}>
            <h3>{o.trackingCode} — {o.recipientName} · {formatBDT(o.total)}</h3>
            <p>From: {o.senderName} ({o.senderPhone}) · To: {o.recipientAddress}, {o.recipientDistrict}</p>
            <p>Service: {o.service === 'written' ? 'Handwritten letter' : 'Pickup'} · Design: {o.designId} · Language: {o.languageId} · Payment: {o.paymentMethod}</p>
            <p>Placed: {new Date(o.createdAt).toLocaleString()}</p>
            <div className="field">
              <label htmlFor={`status-${o.trackingCode}`}>Delivery status</label>
              <select id={`status-${o.trackingCode}`} value={o.status} onChange={(e) => changeStatus(o.trackingCode, e.target.value)}>
                {ORDER_STATUSES.map((s) => (<option key={s} value={s}>{s}</option>))}
              </select>
            </div>
            <details><summary>Letter text</summary><p style={{ whiteSpace: 'pre-wrap' }}>{o.letterText}</p></details>
          </div>
        ))}
      </section>

      <section>
        <h2>Letter languages</h2>
        <p>Edit the greeting, salutation and sign-off for each dialect, or turn a language off. Changes are saved in this browser.</p>
        {languages.map((l) => (
          <div className="card" key={l.id}>
            <h3>{l.name} · {l.nameBn}</h3>
            <div className="field"><label>Greeting</label><input value={l.greeting} onChange={(e) => updateLanguage(l.id, { greeting: e.target.value })} /></div>
            <div className="field"><label>Salutation</label><input value={l.salutation} onChange={(e) => updateLanguage(l.id, { salutation: e.target.value })} /></div>
            <div className="field"><label>Sign-off</label><input value={l.signOff} onChange={(e) => updateLanguage(l.id, { signOff: e.target.value })} /></div>
            <label><input type="checkbox" checked={l.offered} onChange={(e) => updateLanguage(l.id, { offered: e.target.checked })} /> Offered to customers</label>
          </div>
        ))}
      </section>
    </>
  );
}
