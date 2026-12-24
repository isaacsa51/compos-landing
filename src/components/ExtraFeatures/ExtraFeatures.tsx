import { useEffect, useRef, useState } from 'react';

const EXTRAS = [
  {
    tab: '1. Manejo de mesas y reservaciones',
    img: '/brand/extras-mesas.jpg',
    title: 'Mesas y reservaciones',
    desc: 'Organiza tu mapa de mesas por zona, registra reservaciones con horario y asigna meseros en segundos sin perder comensales en horas pico.',
  },
  {
    tab: '2. Tarjetas de lealtad digitales',
    img: '/brand/extras-placeholder.jpg',
    title: 'Fidelidad sin apps',
    desc: 'Genera tarjetas digitales con QR que tus clientes guardan directo en Apple Wallet o Google Wallet para acumular sellos y recompensas.',
  },
  {
    tab: '3. Menú digital con conexión a WhatsApp',
    img: '/brand/extras-whatsapp.jpg',
    title: 'Pedidos directos',
    desc: 'Comparte tu catálogo QR y recibe pedidos estructurados directamente en tu WhatsApp para recoger en tienda o enviar a domicilio.',
  },
  {
    tab: '4. Factura con facilidad',
    img: '/brand/extras-factura.jpg',
    title: 'Facturación CFDI 4.0',
    desc: 'Emite facturas CFDI 4.0 desde el ticket de compra o directamente en caja con tus datos fiscales precargados.',
  },
];

export function ExtraFeatures() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const activeRef = useRef(0);

  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [swapping, setSwapping] = useState(false);

  const show = (k: number) => {
    if (k === activeRef.current) return;
    activeRef.current = k;
    setActive(k);
    setSwapping(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setDisplayed(k);
      setSwapping(false);
    }, 220);
  };

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px) and (prefers-reduced-motion: no-preference)');
    const paint = () => {
      if (!mq.matches || !trackRef.current || !pinRef.current) return;
      const span = Math.max(1, trackRef.current.offsetHeight - pinRef.current.offsetHeight);
      const p = Math.min(1, Math.max(0, -trackRef.current.getBoundingClientRect().top / span));
      show(Math.round(p * (EXTRAS.length - 1)));
    };

    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    paint();

    return () => {
      window.clearTimeout(timerRef.current);
      window.removeEventListener('scroll', paint);
      window.removeEventListener('resize', paint);
    };
  }, []);

  const handleTabClick = (k: number) => {
    const mq = window.matchMedia('(min-width: 960px) and (prefers-reduced-motion: no-preference)');
    if (mq.matches && trackRef.current && pinRef.current) {
      const span = trackRef.current.offsetHeight - pinRef.current.offsetHeight;
      window.scrollTo({
        top: trackRef.current.getBoundingClientRect().top + window.scrollY + (span * k) / (EXTRAS.length - 1),
        behavior: 'smooth',
      });
    } else {
      show(k);
    }
  };

  const currentCopy = EXTRAS[displayed];

  return (
    <section id="funciones-extras" className="block bg-black p-0 text-white">
      <div
        ref={trackRef}
        className="relative motion-safe:min-[960px]:h-[calc(100svh+3*70svh)]"
      >
        <div
          ref={pinRef}
          className="relative block overflow-hidden bg-black py-[72px] min-[960px]:flex min-[960px]:h-svh min-[960px]:min-h-[640px] min-[960px]:items-center min-[960px]:py-0 motion-safe:min-[960px]:sticky motion-safe:min-[960px]:top-0"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 min-[960px]:left-auto min-[960px]:w-[58%]"
          >
            {EXTRAS.map((item, j) => (
              <img
                key={item.img}
                src={item.img}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 block h-full w-full object-cover object-[60%_center] transition-opacity duration-450 ${
                  active === j ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 z-[1] bg-black/78 min-[960px]:bg-[linear-gradient(90deg,#000000_0%,rgb(0_0_0/0.82)_28%,rgb(0_0_0/0.35)_70%,rgb(0_0_0/0.1)_100%)]" />
          </div>

          <div className="relative z-[1] mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-6 min-[960px]:grid-cols-[minmax(300px,380px)_1fr] min-[960px]:gap-[clamp(96px,10vw,180px)]">
            <div>
              <h2 className="mb-9 text-[clamp(32px,4vw,50px)] leading-[1.12] text-white">
                Funciones extras <span className="text-lavender">que también son esenciales</span>
              </h2>
              <div className="flex max-w-[480px] flex-col gap-3" role="tablist" aria-label="Funciones extras esenciales">
                {EXTRAS.map((item, k) => (
                  <button
                    key={item.tab}
                    type="button"
                    role="tab"
                    aria-selected={active === k}
                    onClick={() => handleTabClick(k)}
                    className={`cursor-pointer rounded-[14px] border-0 px-6 py-5 text-left font-sans text-lg font-semibold leading-[1.3] transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lavender ${
                      active === k
                        ? 'bg-[#6B1BFF] text-white'
                        : 'bg-white text-ink hover:bg-wash'
                    }`}
                  >
                    {item.tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative min-h-[200px]">
              <div
                className={`transition-opacity duration-250 ease-out min-[960px]:max-w-[340px] ${
                  swapping ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <h3 className="mb-4 font-display text-[clamp(26px,2.6vw,36px)] font-semibold leading-[1.15] text-white">
                  {currentCopy.title}
                </h3>
                <p className="text-[17px] leading-[1.55] text-white/92">
                  {currentCopy.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
