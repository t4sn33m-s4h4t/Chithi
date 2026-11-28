'use client';

import { DESIGNS, INKS, LanguageOption } from '../lib/data';

const MOTIF_MARK: Record<string, string> = {
  minimal: '—',
  hearts: '♥ ♥ ♥',
  scroll: '❦',
  islamic: '☾',
  lotus: '❀',
  floral: '✿ ✿',
  royal: '♛',
};

export default function LetterPreview(props: {
  designId: string;
  inkId: string;
  greeting: string;
  recipientName: string;
  body: string;
  signOff: string;
  senderName: string;
  language: LanguageOption | undefined;
  handwritingId: string;
}) {
  const design = DESIGNS.find((d) => d.id === props.designId) ?? DESIGNS[0];
  const ink = INKS.find((i) => i.id === props.inkId) ?? INKS[0];
  const fontFamily =
    props.handwritingId === 'calligraphy'
      ? "'Snell Roundhand', 'Segoe Script', cursive"
      : props.handwritingId === 'vintage'
        ? "'Palatino Linotype', Georgia, serif"
        : props.handwritingId === 'print'
          ? "'Trebuchet MS', Verdana, sans-serif"
          : "'Segoe Script', 'Bradley Hand', cursive";

  return (
    <div
      className="letter-paper"
      style={{
        background: design.bg,
        border: `3px double ${design.border}`,
        color: ink.color,
        fontFamily,
      }}
    >
      <div className="letter-motif" aria-hidden="true">{MOTIF_MARK[design.motif] ?? '—'}</div>
      <p className="letter-greeting">
        {props.greeting} {props.recipientName || '…'},
      </p>
      <p className="letter-body">{props.body || 'Your letter will appear here as you write it…'}</p>
      <p className="letter-signoff">
        {props.signOff},
        <br />
        {props.senderName || '…'}
      </p>
      <p className="letter-design-label">
        {design.name} · {props.language?.name ?? ''}
      </p>
    </div>
  );
}
