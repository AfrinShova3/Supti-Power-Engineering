import { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  Calculator,
  FileText,
  Clock,
} from 'lucide-react';
import type {
  CapacityValue,
  GeneratorCategory,
  ServiceItem,
  ServiceValue,
} from '../data/powerData';

/* ---------------- Technical Datasheet Modal ---------------- */
interface DatasheetModalProps {
  generator: GeneratorCategory | null;
  onClose: () => void;
  onRequestQuote: (capacity: CapacityValue) => void;
}

export function DatasheetModal({
  generator,
  onClose,
  onRequestQuote,
}: DatasheetModalProps) {
  useEffect(() => {
    if (!generator) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [generator, onClose]);

  if (!generator) return null;

  const specRows = [
    { label: 'Rated Output Range', value: generator.rangeLabel },
    { label: 'Voltage & Phase', value: `${generator.specs.voltage} · ${generator.specs.phase}` },
    { label: 'Operating Frequency', value: generator.specs.frequency },
    { label: 'Engine Architecture', value: generator.specs.engineType },
    { label: 'Alternator Class', value: generator.specs.alternator },
    { label: 'Acoustic Level', value: generator.specs.acousticRating },
    { label: 'Est. Fuel Consumption (75% Load)', value: generator.specs.fuelAt75 },
    { label: 'Control Module', value: generator.specs.controller },
    { label: 'Enclosure Specification', value: generator.specs.enclosure },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="datasheet-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/70"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface border border-light-outline-variant rounded shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-light-primary text-light-on-primary flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-industrial-orange shrink-0" aria-hidden="true" />
            <div>
              <p className="font-mono text-[12px] text-industrial-orange tabular-nums">
                {generator.rangeLabel} · 50Hz Technical Overview
              </p>
              <h3
                id="datasheet-title"
                className="font-headline text-[20px] font-semibold text-light-on-primary"
              >
                {generator.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close technical datasheet"
            className="w-9 h-9 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-industrial-orange hover:text-on-industrial-orange flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-6">
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
            {generator.description}
          </p>

          <div className="border border-light-outline-variant rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody>
                {specRows.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={
                      idx % 2 === 0
                        ? 'bg-light-surface-container-low'
                        : 'bg-light-surface'
                    }
                  >
                    <th className="px-4 py-2.5 font-label text-[13px] font-semibold text-light-primary w-2/5 border-b border-light-outline-variant">
                      {row.label}
                    </th>
                    <td className="px-4 py-2.5 font-body text-[13px] text-light-on-surface tabular-nums border-b border-light-outline-variant">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-label text-[13px] font-semibold text-light-primary uppercase tracking-wider">
              Typical Applications
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {generator.specs.idealApplications.map((app) => (
                <li
                  key={app}
                  className="px-3 py-2 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface flex items-start gap-2"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-industrial-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-sm border border-light-outline-variant text-light-on-surface font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onRequestQuote(generator.id);
                onClose();
              }}
              className="px-5 py-2.5 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors cursor-pointer"
            >
              Request Quote for {generator.rangeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Service Scope Modal ---------------- */
interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (serviceValue: ServiceValue, note: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onRequestService,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/70"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface border border-light-outline-variant rounded shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-light-primary text-light-on-primary flex items-center justify-between gap-4">
          <div>
            <span className="font-label text-[12px] text-industrial-orange uppercase tracking-wider">
              Engineering Scope
            </span>
            <h3
              id="service-modal-title"
              className="font-headline text-[20px] font-semibold text-light-on-primary"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-9 h-9 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-industrial-orange hover:text-on-industrial-orange flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
            {service.summary}
          </p>

          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
            <Clock
              className="w-4 h-4 text-industrial-orange shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-[13px] font-semibold text-light-primary">
              Response Target: {service.responseSla}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="font-label text-[13px] font-semibold text-light-primary uppercase tracking-wider">
              Key Deliverables
            </h4>
            <ul className="flex flex-col gap-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-[14px] leading-[22px] text-light-on-surface"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-industrial-orange shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-[13px] font-body text-light-on-surface-variant border-t border-light-outline-variant pt-4">
            <span className="font-semibold text-light-primary">
              Best suited for:{' '}
            </span>
            {service.applicableFor}
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-sm border border-light-outline-variant text-light-on-surface font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onRequestService(
                  service.serviceValue,
                  `Inquiry regarding: ${service.title}.`
                );
                onClose();
              }}
              className="px-5 py-2.5 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors cursor-pointer"
            >
              Request This Service
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- kVA Load Estimator Modal ---------------- */
interface LoadCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRecommendation: (capacity: CapacityValue, note: string) => void;
}

function mapKvaToCategory(kva: number): {
  category: CapacityValue;
  label: string;
} {
  if (kva <= 20) return { category: '5-20', label: '5–20 kVA' };
  if (kva <= 60) return { category: '25-60', label: '25–60 kVA' };
  if (kva <= 150) return { category: '80-150', label: '80–150 kVA' };
  if (kva <= 500) return { category: '200-500', label: '200–500 kVA' };
  if (kva <= 1000) return { category: '500-1000', label: '500–1000 kVA' };
  return { category: '1000+', label: '1000+ kVA' };
}

export function LoadCalculatorModal({
  isOpen,
  onClose,
  onApplyRecommendation,
}: LoadCalculatorModalProps) {
  const [runningKw, setRunningKw] = useState<number>(120);
  const [motorLoadShare, setMotorLoadShare] = useState<'low' | 'medium' | 'high'>('medium');
  const [headroomPct, setHeadroomPct] = useState<number>(20);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const surgeFactor =
    motorLoadShare === 'low' ? 1.05 : motorLoadShare === 'medium' ? 1.15 : 1.3;
  const baseKva = runningKw / 0.8;
  const recommendedKva = Math.ceil(
    baseKva * surgeFactor * (1 + headroomPct / 100)
  );
  const matchedTier = mapKvaToCategory(recommendedKva);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="calc-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/70"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-light-surface border border-light-outline-variant rounded shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-light-primary text-light-on-primary flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Calculator
              className="w-5 h-5 text-industrial-orange shrink-0"
              aria-hidden="true"
            />
            <h3
              id="calc-modal-title"
              className="font-headline text-[18px] font-semibold text-light-on-primary"
            >
              Generator kVA Load Estimator
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close kVA load estimator"
            className="w-9 h-9 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-industrial-orange hover:text-on-industrial-orange flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-light-primary">
              Total Connected Running Load (kW)
            </span>
            <input
              type="number"
              min={4}
              max={2500}
              value={runningKw}
              onChange={(e) =>
                setRunningKw(Math.max(4, Number(e.target.value) || 4))
              }
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-mono text-[15px] text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-light-primary">
              Inductive Motor / Chiller / Lift Starting Surge
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'low', label: 'Low (Lighting/IT)' },
                  { id: 'medium', label: 'Medium (HVAC)' },
                  { id: 'high', label: 'High (Heavy Motors)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMotorLoadShare(opt.id)}
                  className={`px-3 py-2 rounded-sm border font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                    motorLoadShare === opt.id
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-[14px] font-semibold text-light-primary">
                Expansion &amp; Standby Margin
              </span>
              <span className="font-mono text-[13px] font-semibold text-light-secondary tabular-nums">
                +{headroomPct}%
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={35}
              step={5}
              value={headroomPct}
              onChange={(e) => setHeadroomPct(Number(e.target.value))}
              className="w-full accent-industrial-orange cursor-pointer"
            />
          </label>

          <div className="p-4 rounded bg-light-primary text-light-on-primary flex items-center justify-between gap-4">
            <div>
              <p className="font-label text-[12px] text-light-on-primary-container uppercase tracking-wider">
                Estimated Minimum Rating (PF 0.8)
              </p>
              <p className="font-mono text-[26px] font-semibold text-industrial-orange tabular-nums">
                {recommendedKva} kVA
              </p>
            </div>
            <div className="text-right">
              <p className="font-label text-[12px] text-light-on-primary-container">
                Recommended Tier
              </p>
              <p className="font-mono text-[16px] font-semibold text-light-on-primary tabular-nums">
                {matchedTier.label}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-sm border border-light-outline-variant text-light-on-surface font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onApplyRecommendation(
                  matchedTier.category,
                  `Estimated Load: ${runningKw} kW running (${motorLoadShare} motor surge, +${headroomPct}% margin) -> approx. ${recommendedKva} kVA required.`
                );
                onClose();
              }}
              className="px-5 py-2.5 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors cursor-pointer"
            >
              Apply to Quote Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- WhatsApp Quick Message Modal ---------------- */
interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToForm: (details: string) => void;
}

export function WhatsAppModal({
  isOpen,
  onClose,
  onJumpToForm,
}: WhatsAppModalProps) {
  const [message, setMessage] = useState(
    'Hello SUPTI POWER ENGINEERING, I would like a quotation/consultation for a diesel generator solution.'
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `WhatsApp (+880 1700-000000): ${message}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/70"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-light-surface border border-light-outline-variant rounded shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-light-primary text-light-on-primary flex items-center justify-between">
          <div>
            <p className="font-label text-[12px] text-industrial-orange uppercase tracking-wider">
              Direct Support Desk
            </p>
            <h3
              id="wa-modal-title"
              className="font-headline text-[18px] font-semibold text-light-on-primary"
            >
              WhatsApp Engineering Support
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp support modal"
            className="w-9 h-9 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-industrial-orange hover:text-on-industrial-orange flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="px-4 py-3 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
            <span className="font-label text-[13px] font-semibold text-light-primary">
              WhatsApp Hotline
            </span>
            <span className="font-mono text-[14px] font-semibold text-light-primary tabular-nums">
              +880 1700-000000
            </span>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-light-primary">
              Your Inquiry Message
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-light-outline-variant text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  <span>Copied Message</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Number &amp; Message</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                onJumpToForm(message);
                onClose();
              }}
              className="px-4 py-2.5 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[13px] font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors cursor-pointer"
            >
              Send via Quote Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
