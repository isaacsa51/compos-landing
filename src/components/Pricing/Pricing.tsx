import { useState } from 'react';

type Period = 'mes' | 'anio';

const PRICES: Record<Period, { esencial: string; completo: string; note: string }> = {
  mes: {
    esencial: '$500',
    completo: '$1,250',
    note: 'MXN / mes · IVA incluido',
  },
  anio: {
    esencial: '$400',
    completo: '$1,000',
    note: 'MXN / mes · facturado anual',
  },
};

export function Pricing() {
  const [period, setPeriod] = useState<Period>('mes');
  const p = PRICES[period];

  return (
    <section id="planes-matriz" className="bg-white py-[clamp(64px,8vw,112px)]">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="mb-8 grid grid-cols-1 gap-3.5">
          <h2 className="text-[clamp(32px,3vw+8px,44px)]">
            Planes <span className="text-action">sin plazos forzosos</span>
          </h2>
          <p className="max-w-[60ch] text-muted">
            Precios en pesos mexicanos con IVA incluido. Empieza con lo esencial, pasa al sistema completo o cotiza una versión a la medida de tu operación.
          </p>
        </div>

        <div className="mb-6 flex justify-start">
          <div className="inline-flex gap-1 rounded-full bg-wash p-1" role="group" aria-label="Periodo de cobro">
            <button
              type="button"
              onClick={() => setPeriod('mes')}
              className={`min-h-9 cursor-pointer rounded-full border-0 px-4 font-sans text-sm font-semibold leading-none transition-colors ${period === 'mes' ? 'bg-action text-white' : 'bg-transparent text-muted'
                }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setPeriod('anio')}
              className={`min-h-9 cursor-pointer rounded-full border-0 px-4 font-sans text-sm font-semibold leading-none transition-colors ${period === 'anio' ? 'bg-action text-white' : 'bg-transparent text-muted'
                }`}
            >
              Anual (−20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {/* Esencial */}
          <article className="flex flex-col gap-6 rounded-2xl bg-white p-8 shadow-card">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl">Esencial</h3>
              <p className="text-[15px] text-muted">
                Para empezar a vender rápido con control real de caja e inventario.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-rule pt-5">
              <span className="font-display text-[44px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                {p.esencial}
              </span>
              <small className="font-mono text-[13px] font-medium leading-[1.3] text-muted">
                {p.note}
              </small>
            </div>

            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm text-ink">
              {[
                'Pedidos, splits y propinas',
                'Inventario con descuento por receta',
                'Reportes, bitácora y corte de caja',
                'Tarjetas de lealtad en Wallet',
              ].map((item) => (
                <li key={item} className="relative pl-[18px] before:absolute before:top-[0.55em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-action">
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contacto"
              className="mt-auto inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-transparent px-[22px] text-[15px] font-semibold leading-none text-ink no-underline shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-white"
            >
              Empezar prueba gratis
            </a>
          </article>

          {/* Completo */}
          <article className="flex flex-col gap-6 rounded-2xl bg-white p-8 shadow-[inset_0_0_0_2px_var(--color-action),var(--shadow-lift)]">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl text-action">Completo</h3>
                <span className="inline-flex items-center rounded-full bg-wash px-2.5 py-1 font-mono text-xs font-semibold leading-none text-action">
                  Recomendado
                </span>
              </div>
              <p className="text-[15px] text-muted">
                Todo el piso, cocina, entregas y facturación conectados en red local.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-rule pt-5">
              <span className="font-display text-[44px] font-bold leading-none tracking-[-0.03em] text-action tabular-nums">
                {p.completo}
              </span>
              <small className="font-mono text-[13px] font-medium leading-[1.3] text-muted">
                {p.note}
              </small>
            </div>

            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm text-ink">
              {[
                'Todo lo incluido en Esencial',
                'Pantallas KDS e impresoras térmicas',
                'Mapa de mesas y reservaciones',
                'Menú digital con WhatsApp y CFDI 4.0',
              ].map((item) => (
                <li key={item} className="relative pl-[18px] before:absolute before:top-[0.55em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-action">
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contacto"
              className="mt-auto inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-action px-[22px] text-[15px] font-semibold leading-none text-white no-underline transition-colors hover:bg-action-hover"
            >
              Elegir Completo
            </a>
          </article>

          {/* Extendido: ancho completo en fondo negro */}
          <article className="col-span-full grid grid-cols-1 items-center gap-6 rounded-2xl bg-black p-8 text-white shadow-[0_28px_56px_-28px_rgb(0_0_0/0.55)] md:grid-cols-[minmax(0,1.5fr)_minmax(240px,0.9fr)] md:gap-x-12 md:gap-y-8 md:px-10 md:py-9">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[28px] text-white">Extendido</h3>
                </div>
                <p className="max-w-[56ch] text-[15px] text-white/76">
                  Adaptado a tu operación cuando necesitas funciones, cambios o flujos específicos.
                </p>
              </div>

              <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 text-sm text-white/92 md:grid-cols-2">
                {[
                  'Todo lo incluido en Completo',
                  'Desarrollo de cambios y reglas a medida',
                  'Integraciones y reportes personalizados',
                  'Acompañamiento dedicado en implementación',
                ].map((item) => (
                  <li key={item} className="relative pl-[18px] before:absolute before:top-[0.55em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-lavender">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5 border-t border-white/14 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-9">
              <div className="flex flex-col gap-1.5">
                <span className="font-display text-[clamp(32px,2.5vw+12px,40px)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                  A cotización
                </span>
                <small className="font-mono text-[13px] font-medium leading-[1.3] text-lavender">
                  Según los cambios necesarios
                </small>
              </div>
              <a
                href="#contacto"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-action px-[22px] text-[15px] font-semibold leading-none text-white no-underline transition-colors hover:bg-action-hover"
              >
                Solicitar cotización
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
