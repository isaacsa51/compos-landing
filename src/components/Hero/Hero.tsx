import { useRef } from 'react';
import type { MouseEvent } from 'react';

export function Hero() {
  const tabletRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const tablet = tabletRef.current;
    if (!tablet || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    tablet.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(2) + 'deg');
    tablet.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - 0.5) * 10).toFixed(2) + 'deg');
  };

  const handleMouseLeave = () => {
    const tablet = tabletRef.current;
    if (!tablet) return;
    tablet.style.setProperty('--rx', '0deg');
    tablet.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="hero-matriz" className="relative overflow-hidden pt-[136px] pb-24">
      <video
        src="/brand/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 z-0 h-[calc(100%+80px)] w-[calc(100%+80px)] object-cover opacity-30 blur-md saturate-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,transparent_0%,transparent_65%,#FFFFFF_100%)]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1180px] grid-cols-12 items-center gap-8 px-6">
        <div className="col-span-12 flex flex-col gap-5 lg:col-span-5">
          <h1 className="text-[clamp(40px,4vw+12px,68px)]">
            Abre y vende hoy con los dispositivos que ya tienes.
          </h1>
          <p className="max-w-[44ch] text-xl text-muted">
            El punto de venta que opera sin internet desde el minuto uno, sin rentar hardware propietario ni esperar instalaciones.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="#contacto"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-action px-[22px] text-[15px] font-semibold leading-none text-white no-underline transition-colors hover:bg-action-hover"
            >
              Solicitar prueba hoy
            </a>
            <a
              href="#funciones-sistema"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-transparent px-[22px] text-[15px] font-semibold leading-none text-ink no-underline shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-white"
            >
              Ver funciones
            </a>
          </div>
        </div>

        <div
          className="col-span-12 [perspective:1400px] lg:col-span-7"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={tabletRef}
            className="rounded-[26px] bg-ink p-3 shadow-[0_60px_120px_-40px_rgb(14_14_24/0.5)] will-change-transform transition-transform duration-400 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transition-none motion-reduce:[transform:none]"
          >
            <img
              src="/brand/hero-menu.webp"
              alt="Menú de Compos en una tablet, con productos, la orden en curso y los botones de cobro"
              width={938}
              height={680}
              className="block h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
