import { useEffect, useRef, useState } from 'react';

type Tone = 'green' | 'amber' | 'red';

interface LogEvent {
  t: string;
  hace: string;
  ev: string;
  cat: string;
  who: string;
  amt: number;
  tone: Tone;
  s: string;
}

const EVENTS: LogEvent[] = [
  { t: '3:19:35 p.m.', hace: 'hace 1h', ev: 'Turno abierto', cat: 'Caja y turnos', who: 'Isaac', amt: 0, tone: 'green', s: '$0.00' },
  { t: '3:52:58 p.m.', hace: 'hace 43 min', ev: 'Cuenta pagada · A-0005', cat: 'Ventas y cuentas', who: 'Isaac', amt: 475, tone: 'green', s: '+475.00' },
  { t: '3:55 p.m.', hace: 'hace 40 min', ev: 'Retiro de efectivo', cat: 'Caja · Pago a proveedor', who: 'Isaac', amt: 0, tone: 'amber', s: '−100.00' },
  { t: '4:02 p.m.', hace: 'hace 33 min', ev: 'Descuento 10% Empleado', cat: 'Autorizado por gerente', who: 'Gerente', amt: 0, tone: 'red', s: '−24.00' },
  { t: '4:10 p.m.', hace: 'hace 25 min', ev: 'Cuenta pagada · B1', cat: 'Tarjeta Clip', who: 'Mesero #1', amt: 320, tone: 'green', s: '+320.00' },
  { t: '4:18 p.m.', hace: 'hace 17 min', ev: 'Trabajó sin registrar entrada · Isaac', cat: 'Seguridad y acceso', who: 'Isaac', amt: 0, tone: 'red', s: '—' },
];

const ICON_TONE: Record<Tone, string> = {
  red: 'bg-[#3A2324] text-[#F0746B]',
  green: 'bg-[#213328] text-[#7BE3A6]',
  amber: 'bg-[#3A3020] text-[#F5B754]',
};

const CAT_TONE: Record<Tone, string> = {
  red: 'text-[#F0746B]',
  green: 'text-[#7BE3A6]',
  amber: 'text-[#F5B754]',
};

const AMT_TONE: Record<Tone, string> = {
  red: 'text-[#F08A82]',
  green: 'text-[#7BE3A6]',
  amber: 'text-[#F5B754]',
};

function EventIcon({ tone }: { tone: Tone }) {
  if (tone === 'red') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="h-[18px] w-[18px]">
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  if (tone === 'green') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="h-[18px] w-[18px]">
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" />
      <path d="M9 7h6M9 11h6" />
    </svg>
  );
}

interface RowEntry {
  uid: number;
  event: LogEvent;
}

export function AuditLogCard() {
  const uidRef = useRef(1);
  const idxRef = useRef(1);
  const [rows, setRows] = useState<RowEntry[]>([{ uid: 0, event: EVENTS[0] }]);
  const [total, setTotal] = useState(EVENTS[0].amt);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const intervalId = window.setInterval(() => {
      const idx = idxRef.current++;
      const isReset = idx >= EVENTS.length;
      const e = EVENTS[idx % EVENTS.length];
      if (isReset) idxRef.current = 1;

      const uid = uidRef.current++;
      if (isReset) {
        setRows([{ uid, event: e }]);
        setTotal(e.amt);
      } else {
        setRows((prev) => [{ uid, event: e }, ...prev].slice(0, 4));
        setTotal((prev) => prev + e.amt);
      }
    }, 2200);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <article className="col-span-12 flex flex-col overflow-hidden rounded-2xl bg-ink text-paper shadow-card lg:col-span-7">
      <div className="flex flex-col gap-2 px-8 pt-8 pb-5">
        <h3 className="text-[22px] text-white">Cierre de caja, reportes y bitácora de acciones</h3>
        <p className="text-[15px] text-[color-mix(in_srgb,var(--color-paper)_72%,var(--color-ink))]">
          Corte ciego por cajero con registro inmutable de cada venta, cancelación, descuento o apertura de cajón.
        </p>
      </div>

      <div className="mx-6 mb-6 overflow-hidden rounded-[14px] bg-[#17171F] text-[13px]" aria-live="polite">
        <div className="grid grid-cols-[84px_minmax(0,1fr)_76px] items-center gap-3.5 bg-[#22222C] px-[18px] py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A9AAA] md:grid-cols-[110px_minmax(0,1fr)_130px_84px]">
          <span>Tiempo / hora</span>
          <span>Evento y categoría</span>
          <span className="hidden md:block">Responsable / estación</span>
          <span className="text-right">Monto</span>
        </div>

        <div className="h-[304px] overflow-hidden">
          {rows.map(({ uid, event: e }) => (
            <div
              key={uid}
              className="animate-rowin grid h-[76px] grid-cols-[84px_minmax(0,1fr)_76px] items-center gap-3.5 overflow-hidden border-t border-[#2A2A36] px-[18px] md:grid-cols-[110px_minmax(0,1fr)_130px_84px]"
            >
              <div>
                <b className="block font-mono text-[13px] font-semibold leading-[1.2] text-[#E8E8F0]">
                  {e.t}
                </b>
                <small className={`mt-1 block text-xs ${e.tone === 'red' ? 'text-[#F0746B]' : 'text-[#9A9AAA]'}`}>
                  {e.hace}
                </small>
              </div>

              <div className="flex min-w-0 items-start gap-3">
                <i className={`grid h-9 w-9 flex-none place-items-center rounded-[10px] not-italic ${ICON_TONE[e.tone]}`}>
                  <EventIcon tone={e.tone} />
                </i>
                <div className="min-w-0">
                  <b className="block font-display text-[15px] font-semibold leading-[1.25] text-white">
                    {e.ev}
                  </b>
                  <span className={`mt-1 block text-xs ${CAT_TONE[e.tone]}`}>{e.cat}</span>
                </div>
              </div>

              <div className="hidden min-w-0 items-center gap-2.5 md:flex">
                <i className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#BFEBD3] font-sans text-sm font-semibold not-italic leading-none text-ink">
                  {e.who.charAt(0)}
                </i>
                <div className="min-w-0">
                  <b className="block text-sm font-semibold text-white">{e.who}</b>
                  <span className="text-xs text-[#9A9AAA]">station-1</span>
                </div>
              </div>

              <span className={`text-right font-mono text-sm font-semibold leading-none ${AMT_TONE[e.tone]}`}>
                {e.s}
              </span>
            </div>
          ))}
        </div>

        <div className="flex h-14 items-baseline justify-between border-t border-[#2A2A36] px-4 py-3.5">
          <span className="text-[13px] text-[#9A9AAA]">Ventas netas del turno</span>
          <b className="font-display text-[22px] font-bold leading-none text-white">
            ${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </b>
        </div>
      </div>
    </article>
  );
}
