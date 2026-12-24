import { useEffect, useRef, useState } from 'react';

const MOVES: Array<['v' | 'r', number, string]> = [
  ['v', 6, 'Venta · Mesa A2'],
  ['v', 8, 'Venta · Mesa B3'],
  ['v', 10, 'Venta · Mesa C1'],
  ['v', 9, 'Venta · Mesa B1'],
  ['r', 50, 'Reabastecer · compra'],
  ['v', 7, 'Venta · Mesa 08'],
  ['v', 12, 'Venta · Mesa A1'],
  ['v', 6, 'Venta · Mesa 14'],
];

const MIN = 30;
const STEP_LABELS = ['Inventario', 'Ventas por producto', 'Utilidad del día'];

interface MoveRow {
  uid: number;
  text: string;
  sign: string;
}

export function InventoryProfitCard() {
  const moveIdx = useRef(0);
  const moveUid = useRef(1);
  const [qty, setQty] = useState(60);
  const [isRestock, setIsRestock] = useState(false);
  const [moves, setMoves] = useState<MoveRow[]>([
    { uid: 0, text: 'Inventario inicial', sign: '60 pz' },
  ]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const invTimer = window.setInterval(() => {
      const [kind, amount, label] = MOVES[moveIdx.current++ % MOVES.length];
      setIsRestock(kind === 'r');
      setQty((prev) => (kind === 'v' ? Math.max(0, prev - amount) : Math.min(80, prev + amount)));
      setMoves((prev) => [
        { uid: moveUid.current++, text: label, sign: (kind === 'v' ? '−' : '+') + amount + ' pz' },
        ...prev,
      ].slice(0, 3));
    }, 1900);

    const slideTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEP_LABELS.length);
    }, 5000);

    return () => {
      window.clearInterval(invTimer);
      window.clearInterval(slideTimer);
    };
  }, []);

  const isLow = qty < MIN;
  const barWidth = Math.min(100, (qty / 80) * 100) + '%';

  return (
    <article className="col-span-12 flex flex-col overflow-hidden rounded-2xl bg-white shadow-card lg:col-span-5">
      <div className="flex flex-col gap-2 px-8 pt-8 pb-5">
        <h3 className="text-[22px]">Ganancias, mermas e inventario</h3>
        <p className="text-[15px] text-muted">
          Cada venta descuenta insumos por receta y te avisa cuando algo está por agotarse.
        </p>
      </div>

      <div className="relative mx-6 mt-6 h-[390px]">
        {/* Step 0: Inventario */}
        <div
          className={`absolute inset-0 transition-all duration-500 ease-out ${
            activeStep === 0
              ? 'visible translate-x-0 opacity-100'
              : 'invisible translate-x-[18px] opacity-0'
          }`}
        >
          <div className="rounded-xl bg-paper p-5 shadow-card" aria-live="polite">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <b className="font-display text-xl font-bold leading-[1.1]">Servilleta de tela</b>
                <small className="block text-[13px] text-muted">Mínimo 30 pz · Costo $20 / pz</small>
              </div>
              <span
                className={`min-w-[110px] text-right font-mono text-[30px] font-semibold leading-none transition-colors duration-300 ${
                  isLow ? 'text-[#C2412D]' : 'text-ink'
                }`}
              >
                {qty} pz
              </span>
            </div>

            <div className="mt-4 mb-2 h-2 overflow-hidden rounded-lg bg-rule">
              <i
                style={{ width: barWidth }}
                className={`block h-full rounded-lg transition-[width,background-color] duration-600 ease-out ${
                  isLow ? 'bg-[#C2412D]' : 'bg-action'
                }`}
              />
            </div>

            <span
              className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-300 ${
                isLow ? 'bg-[#FBD5CF] text-[#8A1F12]' : 'bg-mint text-ink'
              }`}
            >
              {isLow ? 'Stock crítico' : 'Stock óptimo'}
            </span>

            <div className="mt-3.5 grid h-[84px] content-start gap-1.5 overflow-hidden text-[13px]">
              {moves.map((m) => (
                <div key={m.uid} className="animate-rowin-fast flex justify-between text-muted">
                  <span>{m.text}</span>
                  <b className="font-mono text-ink">{m.sign}</b>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 text-[13px]">
              <span
                className={`rounded-full px-3 py-[7px] transition-colors duration-300 ${
                  isRestock ? 'bg-action text-white' : 'shadow-[inset_0_0_0_1px_var(--color-rule)]'
                }`}
              >
                Reabastecer
              </span>
              <span className="rounded-full px-3 py-[7px] shadow-[inset_0_0_0_1px_var(--color-rule)]">
                Contar
              </span>
              <span className="rounded-full px-3 py-[7px] shadow-[inset_0_0_0_1px_var(--color-rule)]">
                Merma
              </span>
            </div>
          </div>
        </div>

        {/* Step 1: Ventas por producto */}
        <div
          className={`absolute inset-0 transition-all duration-500 ease-out ${
            activeStep === 1
              ? 'visible translate-x-0 opacity-100'
              : 'invisible translate-x-[18px] opacity-0'
          }`}
        >
          <div className="flex justify-between pb-2 font-display text-base font-semibold leading-[1.2]">
            <span>Venta por producto</span>
            <b>Hoy</b>
          </div>
          {[
            ['Ensalada caprese', '42 pz', '$6,720'],
            ['Risotto ai funghi', '28 pz', '$8,820'],
            ['Latte vainilla', '64 pz', '$4,480'],
          ].map(([name, count, price], idx) => (
            <div
              key={name}
              style={activeStep === 1 ? { animationDelay: `${idx * 100}ms` } : undefined}
              className={`grid grid-cols-[1fr_auto_auto] items-center gap-3.5 border-t border-rule py-3 text-sm ${
                activeStep === 1 ? 'animate-rowin' : ''
              }`}
            >
              <span>{name}</span>
              <b className="font-mono text-xs font-medium text-muted">{count}</b>
              <span className="font-mono text-sm font-semibold">{price}</span>
            </div>
          ))}
        </div>

        {/* Step 2: Utilidad del día */}
        <div
          className={`absolute inset-0 transition-all duration-500 ease-out ${
            activeStep === 2
              ? 'visible translate-x-0 opacity-100'
              : 'invisible translate-x-[18px] opacity-0'
          }`}
        >
          <div className="flex justify-between pb-2 font-display text-base font-semibold leading-[1.2]">
            <span>Utilidad del día</span>
            <b>64%</b>
          </div>
          {[
            { label: 'Ventas netas', val: '$14,280', total: false },
            { label: 'Costo de venta', val: '−$5,140', total: false },
            { label: 'Utilidad bruta', val: '$9,140', total: true },
          ].map((row, idx) => (
            <div
              key={row.label}
              style={activeStep === 2 ? { animationDelay: `${idx * 100}ms` } : undefined}
              className={`grid grid-cols-[1fr_auto_auto] items-center gap-3.5 border-t border-rule py-3 text-sm ${
                row.total ? 'font-bold' : ''
              } ${activeStep === 2 ? 'animate-rowin' : ''}`}
            >
              <span>{row.label}</span>
              <b />
              <span className={`font-mono text-sm font-semibold ${row.total ? 'text-action' : ''}`}>
                {row.val}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 pt-4 pb-6">
        <button
          type="button"
          aria-label="Vista anterior"
          onClick={() => setActiveStep((prev) => (prev - 1 + STEP_LABELS.length) % STEP_LABELS.length)}
          className="h-9 w-9 cursor-pointer rounded-full border-0 bg-wash font-sans text-xl font-semibold leading-none text-action transition-colors hover:bg-lavender"
        >
          ‹
        </button>

        <div className="flex gap-1.5" role="tablist" aria-label="Vista de ganancias">
          {STEP_LABELS.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-selected={activeStep === i}
              onClick={() => setActiveStep(i)}
              className={`h-2 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${
                activeStep === i ? 'w-6 bg-action' : 'w-2 bg-rule'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Vista siguiente"
          onClick={() => setActiveStep((prev) => (prev + 1) % STEP_LABELS.length)}
          className="h-9 w-9 cursor-pointer rounded-full border-0 bg-wash font-sans text-xl font-semibold leading-none text-action transition-colors hover:bg-lavender"
        >
          ›
        </button>
      </div>
    </article>
  );
}
