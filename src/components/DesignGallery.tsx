'use client';

import { DESIGNS } from '../lib/data';
import { formatBDT } from '../lib/pricing';

const SWATCH: Record<string, string> = {
  minimal: 'linear-gradient(135deg,#fffdf6,#f3ead2)',
  hearts: 'linear-gradient(135deg,#fff0f3,#ffd6e0)',
  scroll: 'linear-gradient(135deg,#f3e5c3,#e0c48d)',
  islamic: 'linear-gradient(135deg,#eef6ee,#bfe3c8)',
  lotus: 'linear-gradient(135deg,#fdf3f7,#f3c9e0)',
  floral: 'linear-gradient(135deg,#f7fbf0,#d9ecc0)',
  royal: 'linear-gradient(135deg,#fff8e6,#f0d48a)',
};

const MARK: Record<string, string> = {
  minimal: '—',
  hearts: '♥',
  scroll: '❦',
  islamic: '☾',
  lotus: '❀',
  floral: '✿',
  royal: '♛',
};

export default function DesignGallery(props: {
  selectedId: string;
  onSelect: (id: string) => void;
  cta?: string;
}) {
  return (
    <div className="design-grid">
      {DESIGNS.map((d) => (
        <article
          key={d.id}
          className={`design-card ${props.selectedId === d.id ? 'selected' : ''}`}
          onClick={() => props.onSelect(d.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') props.onSelect(d.id); }}
        >
          <div className="design-swatch" style={{ background: SWATCH[d.motif], borderColor: d.border }}>
            <span className="design-mark" style={{ color: d.border }}>{MARK[d.motif]}</span>
            <span className="design-swatch-name">{d.name}</span>
          </div>
          <h3>{d.name}</h3>
          <p className="design-bn">{d.nameBn}</p>
          <p>{d.blurb}</p>
          <p className="price">{d.price === 0 ? 'Included' : `+ ${formatBDT(d.price)}`}</p>
          <button type="button" className="btn btn-small" onClick={(e) => { e.stopPropagation(); props.onSelect(d.id); }}>
            {props.cta ?? 'Use this design'}
          </button>
        </article>
      ))}
    </div>
  );
}
