'use client';

import { useEffect, useState } from 'react';
import { ORDER_STATUSES } from '../../lib/data';
import { formatBDT } from '../../lib/pricing';
import { getOrderStore, Order } from '../../lib/store';

export default function TrackPage() {
  const [code, setCode] = useState('');
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get('code');
    if (c) { setCode(c); setOrder(getOrderStore().getOrder(c) ?? null); }
  }, []);

  function lookup(e: React.FormEvent) {
    e.preventDefault();
    setOrder(getOrderStore().getOrder(code.trim()) ?? null);
  }

  const currentIdx = order ? ORDER_STATUSES.indexOf(order.status) : -1;

  return (
    <section>
      <h1>Track your order</h1>
      <p>Enter your tracking code, e.g. CTH-ABC123.</p>
      <form onSubmit={lookup}>
        <div className="field">
          <label htmlFor="code">Tracking code</label>
          <input id="code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="CTH-XXXXXX" />
        </div>
        <button className="btn" type="submit">Track</button>
      </form>

      {order === null && <p className="notice">No order found for that code. Check the code and try again.</p>}
      {order && (
        <div className="card" style={{ marginTop: 20 }}>
          <h2>{order.trackingCode} — {order.status}</h2>
          <p>To: {order.recipientName} · {order.recipientDistrict}</p>
          <p>Total: {formatBDT(order.total)} · Payment: {order.paymentMethod}</p>
          <ol className="timeline">
            {ORDER_STATUSES.map((s, i) => (
              <li key={s} className={i < currentIdx ? 'done' : i === currentIdx ? 'current' : ''}>
                {s}
                {order.statusHistory.find((h) => h.status === s) && (
                  <> — {new Date(order.statusHistory.find((h) => h.status === s)!.at).toLocaleString()}</>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
