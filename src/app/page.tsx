'use client';

import { useState } from 'react';
import DesignGallery from '../components/DesignGallery';
import { PRICING } from '../lib/data';
import { formatBDT } from '../lib/pricing';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [designId, setDesignId] = useState('lovely-hearts');
  const router = useRouter();
  return (
    <>
      <section className="hero">
        <p>✉ চিঠি · The Analog Social Network</p>
        <h1>A real letter, written by hand,<br />delivered by hand.</h1>
        <p>
          In a world of screens, Chithi helps you send something real.
          Design your own letter or pick a ready-made one, customise it,
          and our delivery person hand-delivers it anywhere in Bangladesh.
        </p>
        <div className="hero-cta">
          <a className="btn" href="/studio">Write a letter — from {formatBDT(PRICING.baseWritten)}</a>
          <a className="btn btn-secondary" href="/studio?service=pickup">Book a pickup — from {formatBDT(PRICING.basePickup)}</a>
        </div>
        <div className="price-strip">
          <span className="price-chip">Custom letter from {formatBDT(PRICING.baseWritten)}</span>
          <span className="price-chip">Pickup from {formatBDT(PRICING.basePickup)}</span>
          <span className="price-chip">Delivery Dhaka {formatBDT(PRICING.deliveryDhaka)} · Nationwide {formatBDT(PRICING.deliveryNationwide)}</span>
          <span className="price-chip">bKash · Nagad · Cash on Delivery</span>
        </div>
      </section>

      <section>
        <h2>How it works</h2>
        <div className="steps">
          <div className="step"><h3>1. Design it</h3><p>Pick a template or write your own, choose a design, paper, handwriting and extras — in Standard Bangla, English, or your home dialect.</p></div>
          <div className="step"><h3>2. We write it</h3><p>We handwrite your letter on the paper you chose, seal it in your envelope, and add your wax seal and extras.</p></div>
          <div className="step"><h3>3. We deliver it</h3><p>A delivery person hand-delivers it to your person, anywhere in Bangladesh. Track it with your code, like CTH-ABC123.</p></div>
          <div className="step"><h3>Or send your own</h3><p>Already wrote a letter? Book a pickup — we collect it from you and deliver it, from {formatBDT(PRICING.basePickup)}.</p></div>
        </div>
      </section>

      <section>
        <h2>Pick a design</h2>
        <p>Choose a design below — it opens the Letter Studio with that design already applied. Every design has its own visual preview.</p>
        <DesignGallery
          selectedId={designId}
          onSelect={(id) => { setDesignId(id); router.push(`/studio?design=${id}`); }}
          cta="Use this design"
        />
      </section>

      <section>
        <h2>Letters in your own voice</h2>
        <p>Standard Bangla · English · Noakhailla · Barishali · Chatgaiya · Syloti. Pick a language in the Studio and the greeting, opening and sign-off adapt to it.</p>
        <p><a href="/studio">Open the Letter Studio →</a> · <a href="/track">Track an order →</a> · <a href="/admin">Admin (Orders) →</a></p>
      </section>
    </>
  );
}
