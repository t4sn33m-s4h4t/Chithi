'use client';

import { useEffect, useMemo, useState } from 'react';
import DesignGallery from '../../components/DesignGallery';
import LetterPreview from '../../components/LetterPreview';
import {
  DESIGNS, ENVELOPES, EXTRAS, HANDWRITING, INKS, PAPERS, PAYMENT_METHODS,
  TEMPLATES, WAX_SEALS,
} from '../../lib/data';
import { calculateTotal, formatBDT, makeTrackingCode } from '../../lib/pricing';
import { getOrderStore, Order } from '../../lib/store';

export default function StudioPage() {
  const store = useMemo(() => getOrderStore(), []);
  const [languages, setLanguages] = useState(() => store.listLanguages());
  const [service, setService] = useState<'written' | 'pickup'>('written');
  const [templateId, setTemplateId] = useState('love');
  const [languageId, setLanguageId] = useState('standard');
  const [designId, setDesignId] = useState('lovely-hearts');
  const [paperId, setPaperId] = useState('classic-white');
  const [handwritingId, setHandwritingId] = useState('cursive');
  const [inkId, setInkId] = useState('black');
  const [envelopeId, setEnvelopeId] = useState('white');
  const [sealId, setSealId] = useState('none');
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [letterText, setLetterText] = useState(TEMPLATES[0].bodyBn);
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderAddress, setSenderAddress] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [recipientDistrict, setRecipientDistrict] = useState('Dhaka');
  const [deliveryArea, setDeliveryArea] = useState<'dhaka' | 'nationwide'>('dhaka');
  const [express, setExpress] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('Cash on Delivery');
  const [placed, setPlaced] = useState<Order | null>(null);
  const [error, setError] = useState('');

  // Read ?design=… / ?service=pickup from the homepage gallery links.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const d = q.get('design');
    if (d && DESIGNS.some((x) => x.id === d)) setDesignId(d);
    if (q.get('service') === 'pickup') setService('pickup');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const language = languages.find((l) => l.id === languageId) ?? languages[0];
  const offeredLanguages = languages.filter((l) => l.offered);

  function applyTemplate(id: string, langId: string) {
    setTemplateId(id);
    const t = TEMPLATES.find((x) => x.id === id);
    if (!t) { setLetterText(''); return; }
    setLetterText(langId === 'english' ? t.bodyEn : t.bodyBn);
  }

  const { total, lines } = calculateTotal({
    service, designId, paperId, handwritingId, inkId, envelopeId, sealId, extraIds, deliveryArea, express,
  });

  function toggleExtra(id: string) {
    setExtraIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!recipientName.trim() || !senderName.trim() || !recipientAddress.trim()) {
      setError('Please fill in your name, the recipient’s name, and the recipient’s address.');
      return;
    }
    const code = makeTrackingCode();
    const order: Order = {
      trackingCode: code,
      createdAt: new Date().toISOString(),
      senderName, senderPhone, senderAddress,
      recipientName, recipientAddress, recipientDistrict,
      service, templateId, languageId, designId,
      letterText: service === 'pickup' ? '(Customer’s own letter — pickup)' : letterText,
      total, paymentMethod,
      status: 'Received',
      statusHistory: [{ status: 'Received', at: new Date().toISOString() }],
    };
    store.saveOrder(order);
    setPlaced(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (placed) {
    return (
      <section>
        <h1>Order placed — thank you!</h1>
        <div className="card">
          <p>Your tracking code is:</p>
          <p style={{ fontSize: '1.8rem', fontWeight: 800 }}>{placed.trackingCode}</p>
          <p>Total: <strong>{formatBDT(placed.total)}</strong> · Payment: {placed.paymentMethod} (manual — we will confirm by phone).</p>
          <p>Status: <strong>{placed.status}</strong></p>
          <a className="btn" href={`/track?code=${placed.trackingCode}`}>Track this order</a>{' '}
          <button className="btn btn-secondary" onClick={() => setPlaced(null)}>Write another letter</button>
        </div>
        <p className="notice">For bKash / Nagad, we confirm the payment by phone after you place the order. No live payment gateway is connected in this standalone version — see README.</p>
      </section>
    );
  }

  return (
    <>
      <h1>Letter Studio</h1>
      <p>Design your letter, preview it live, and place your order. Prices in BDT (৳).</p>

      <div className="field">
        <label>Service</label>
        <div className="options">
          <button type="button" className={`chip ${service === 'written' ? 'selected' : ''}`} onClick={() => setService('written')}>We write it — from ৳249</button>
          <button type="button" className={`chip ${service === 'pickup' ? 'selected' : ''}`} onClick={() => setService('pickup')}>Pickup of my own letter — from ৳99</button>
        </div>
      </div>

      <section>
        <h2>1. Pick a design</h2>
        <DesignGallery selectedId={designId} onSelect={setDesignId} />
      </section>

      <div className="studio-grid">
        <div>
          <h2>2. Choose a template &amp; language</h2>
          <div className="field">
            <label htmlFor="template">Template (or blank)</label>
            <select id="template" value={templateId} onChange={(e) => applyTemplate(e.target.value, languageId)}>
              <option value="">Blank page — write your own</option>
              {TEMPLATES.map((t) => (<option key={t.id} value={t.id}>{t.name} · {t.nameBn}</option>))}
            </select>
          </div>
          <div className="field">
            <label>Language / dialect</label>
            <div className="options">
              {offeredLanguages.map((l) => (
                <button key={l.id} type="button" className={`chip ${languageId === l.id ? 'selected' : ''}`} onClick={() => { setLanguageId(l.id); if (templateId) applyTemplate(templateId, l.id); }}>
                  {l.name} — “{l.greeting}”
                </button>
              ))}
            </div>
            {language && <p>Sample: {language.greeting} … · Sign-off: {language.signOff}</p>}
          </div>

          {service === 'written' && (
            <div className="field">
              <label htmlFor="letterText">Your letter (fully editable)</label>
              <textarea id="letterText" value={letterText} onChange={(e) => setLetterText(e.target.value)} />
            </div>
          )}
          {service === 'pickup' && (
            <p className="notice">Pickup: write your letter on paper at home. We collect it from you and hand-deliver it. No need to type the letter here.</p>
          )}

          <h2>3. Customise it</h2>
          {([
            ['Paper', PAPERS, paperId, setPaperId],
            ['Handwriting', HANDWRITING, handwritingId, setHandwritingId],
            ['Ink', INKS, inkId, setInkId],
            ['Envelope', ENVELOPES, envelopeId, setEnvelopeId],
            ['Wax seal', WAX_SEALS, sealId, setSealId],
          ] as const).map(([label, list, value, setter]) => (
            <div className="field" key={label}>
              <label>{label}</label>
              <div className="options">
                {list.map((opt) => (
                  <button key={opt.id} type="button" className={`chip ${value === opt.id ? 'selected' : ''}`} onClick={() => (setter as (v: string) => void)(opt.id)}>
                    {opt.name}{opt.price > 0 ? ` (+${formatBDT(opt.price)})` : ''}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="field">
            <label>Extras</label>
            <div className="options">
              {EXTRAS.map((ex) => (
                <button key={ex.id} type="button" className={`chip ${extraIds.includes(ex.id) ? 'selected' : ''}`} onClick={() => toggleExtra(ex.id)}>
                  {ex.name} (+{formatBDT(ex.price)})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2>Live preview</h2>
          <LetterPreview
            designId={designId} inkId={inkId}
            greeting={language?.greeting ?? 'প্রিয়'}
            recipientName={recipientName} body={service === 'pickup' ? 'Your own handwritten letter — we will pick it up and deliver it as it is.' : letterText}
            signOff={language?.signOff ?? ''} senderName={senderName}
            language={language} handwritingId={handwritingId}
          />
          <div className="summary" style={{ marginTop: 16 }}>
            <h3>Price summary</h3>
            {lines.map((l) => (<div className="summary-row" key={l.label}><span>{l.label}</span><span>{formatBDT(l.amount)}</span></div>))}
            <div className="summary-total"><span>Total</span><span>{formatBDT(total)}</span></div>
          </div>
        </div>
      </div>

      <section>
        <h2>4. Delivery &amp; payment</h2>
        <form onSubmit={placeOrder}>
          <div className="field"><label htmlFor="senderName">Your name</label><input id="senderName" value={senderName} onChange={(e) => setSenderName(e.target.value)} required /></div>
          <div className="field"><label htmlFor="senderPhone">Your phone</label><input id="senderPhone" value={senderPhone} onChange={(e) => setSenderPhone(e.target.value)} placeholder="01XXXXXXXXX" /></div>
          <div className="field"><label htmlFor="senderAddress">Your address (for pickup / contact)</label><input id="senderAddress" value={senderAddress} onChange={(e) => setSenderAddress(e.target.value)} /></div>
          <div className="field"><label htmlFor="recipientName">Recipient’s name</label><input id="recipientName" value={recipientName} onChange={(e) => setRecipientName(e.target.value)} required /></div>
          <div className="field"><label htmlFor="recipientAddress">Recipient’s address</label><input id="recipientAddress" value={recipientAddress} onChange={(e) => setRecipientAddress(e.target.value)} required /></div>
          <div className="field"><label htmlFor="district">Recipient’s district</label><input id="district" value={recipientDistrict} onChange={(e) => setRecipientDistrict(e.target.value)} /></div>
          <div className="field"><label>Delivery area</label>
            <div className="options">
              <button type="button" className={`chip ${deliveryArea === 'dhaka' ? 'selected' : ''}`} onClick={() => setDeliveryArea('dhaka')}>Dhaka — ৳60</button>
              <button type="button" className={`chip ${deliveryArea === 'nationwide' ? 'selected' : ''}`} onClick={() => setDeliveryArea('nationwide')}>Nationwide — ৳120</button>
            </div>
          </div>
          <div className="field"><label><input type="checkbox" checked={express} onChange={(e) => setExpress(e.target.checked)} /> Express delivery (+৳80)</label></div>
          <div className="field"><label htmlFor="payment">Payment method</label>
            <select id="payment" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              {PAYMENT_METHODS.map((m) => (<option key={m} value={m}>{m}</option>))}
            </select>
            <p>bKash / Nagad are confirmed manually by phone. Cash on Delivery is paid to the delivery person.</p>
          </div>
          {error && <p className="notice">{error}</p>}
          <button className="btn" type="submit">Place order — {formatBDT(total)}</button>
        </form>
      </section>
    </>
  );
}
