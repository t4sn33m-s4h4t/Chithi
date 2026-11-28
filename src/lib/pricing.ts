import { DESIGNS, ENVELOPES, EXTRAS, HANDWRITING, INKS, PAPERS, PRICING, WAX_SEALS } from './data';

export type OrderInput = {
  service: 'written' | 'pickup';
  designId: string;
  paperId: string;
  handwritingId: string;
  inkId: string;
  envelopeId: string;
  sealId: string;
  extraIds: string[];
  deliveryArea: 'dhaka' | 'nationwide';
  express: boolean;
};

export function priceOf(list: { id: string; price: number }[], id: string): number {
  return list.find((x) => x.id === id)?.price ?? 0;
}

export function calculateTotal(input: OrderInput): { total: number; lines: { label: string; amount: number }[] } {
  const lines: { label: string; amount: number }[] = [];
  const base = input.service === 'written' ? PRICING.baseWritten : PRICING.basePickup;
  lines.push({ label: input.service === 'written' ? 'Handwritten letter' : 'Pickup of your own letter', amount: base });
  const design = DESIGNS.find((d) => d.id === input.designId);
  if (design && design.price > 0) lines.push({ label: `Design: ${design.name}`, amount: design.price });
  const paper = priceOf(PAPERS, input.paperId);
  if (paper > 0) lines.push({ label: 'Paper', amount: paper });
  const hw = priceOf(HANDWRITING, input.handwritingId);
  if (hw > 0) lines.push({ label: 'Handwriting', amount: hw });
  const ink = priceOf(INKS, input.inkId);
  if (ink > 0) lines.push({ label: 'Ink', amount: ink });
  const env = priceOf(ENVELOPES, input.envelopeId);
  if (env > 0) lines.push({ label: 'Envelope', amount: env });
  const seal = priceOf(WAX_SEALS, input.sealId);
  if (seal > 0) lines.push({ label: 'Wax seal', amount: seal });
  for (const extraId of input.extraIds) {
    const extra = EXTRAS.find((e) => e.id === extraId);
    if (extra) lines.push({ label: extra.name, amount: extra.price });
  }
  const delivery = input.deliveryArea === 'dhaka' ? PRICING.deliveryDhaka : PRICING.deliveryNationwide;
  lines.push({ label: input.deliveryArea === 'dhaka' ? 'Delivery (Dhaka)' : 'Delivery (Nationwide)', amount: delivery });
  if (input.express) lines.push({ label: 'Express delivery', amount: PRICING.expressFee });
  return { total: lines.reduce((s, l) => s + l.amount, 0), lines };
}

export function makeTrackingCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `CTH-${out}`;
}

export function formatBDT(n: number): string {
  return `৳${n.toLocaleString('en-IN')}`;
}
