import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

interface FaqItemData {
  id?: string;
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItemData[] = [
  {
    q: '¿Compos factura?',
    a: 'A partir de febrero de 2027. La facturación CFDI 4.0 llega para que factures desde Compos sin capturar los datos dos veces. Mientras tanto, Compos emite tickets no fiscales y, si tu cliente pide factura, la haces en tu sistema de facturación con los datos del ticket.',
  },
  {
    q: '¿Qué equipo necesito?',
    a: 'Una tablet Android. Los meseros pueden usar su teléfono Android con la misma app. Para tickets y comandas, Compos imprime en impresoras térmicas Bluetooth, USB o de red.',
  },
  {
    q: '¿Qué pasa si se cae el internet?',
    a: 'Nada: sigues tomando pedidos, mandando a cocina y cobrando. Caja, cocina y teléfonos se hablan por la red de tu local. Lo que necesita internet, como respaldos y actualizaciones, sale solo cuando vuelve la conexión.',
  },
  {
    q: '¿Y si se pierde o se descompone la tablet?',
    a: 'Cada noche Compos guarda un respaldo cifrado en la nube. En una tablet nueva eliges «Restaurar un respaldo», escribes tu clave y recuperas menú, inventario, ventas y personal.',
  },
  {
    q: '¿Puedo cobrar con tarjeta?',
    a: 'Sí. Compos se conecta con la terminal Clip y manda el monto directo, sin teclearlo dos veces. También registras efectivo, transferencia y vales, y la comisión de la terminal queda en tus reportes.',
  },
  {
    q: '¿Ya recibe pedidos de Uber Eats, DiDi Food y Rappi?',
    a: 'La cola de pedidos ya existe y la integración directa con las plataformas llega próximamente. Te avisamos en cuanto esté lista para tu negocio.',
  },
  {
    q: '¿Cómo es el soporte?',
    a: 'Por WhatsApp los 7 días de la semana, de 9 a 21 h, y por correo en info@puntocompos.com. Está incluido en todos los planes.',
  },
  {
    q: '¿Cómo funciona la prueba gratis?',
    a: 'Usas el plan Esencial completo durante 14 días sin pagar. Al terminar eliges tu plan o lo dejas, sin cargos.',
  },
  {
    id: 'terminos',
    q: '¿Hay plazo forzoso? ¿Cómo cancelo?',
    a: 'No hay plazo forzoso. El plan mensual se renueva cada mes y el anual cada año. Cancelas cuando quieras con un mensaje a soporte y Compos sigue activo hasta el final del periodo que ya pagaste.',
  },
  {
    q: '¿Hay reembolsos?',
    a: 'El plan mensual no se reembolsa por días sin usar. En el plan anual te devolvemos el pago completo si cancelas en los primeros 30 días; después, sigue activo hasta terminar el año.',
  },
  {
    q: '¿Cómo me llegan las actualizaciones?',
    a: 'Solas. Compos se actualiza con tu licencia y, si algo falla, nos enteramos antes de que tengas que llamarnos.',
  },
];

function FaqAccordionItem({ item }: { item: FaqItemData }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<Animation | null>(null);
  const stateRef = useRef<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleClick = (e: MouseEvent<HTMLElement>) => {
    const details = detailsRef.current;
    const panel = panelRef.current;
    if (!details || !panel) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof panel.animate !== 'function') {
      requestAnimationFrame(() => setIsOpen(details.open));
      return;
    }

    e.preventDefault();

    const currentHeight = details.open ? panel.getBoundingClientRect().height : 0;
    if (animRef.current) {
      animRef.current.cancel();
      animRef.current = null;
    }

    const shouldOpen = stateRef.current === 'closed' || stateRef.current === 'closing';

    if (shouldOpen) {
      stateRef.current = 'opening';
      details.open = true;
      setIsOpen(true);

      const targetHeight = panel.scrollHeight;
      const anim = panel.animate(
        [
          { height: currentHeight + 'px', opacity: currentHeight > 0 ? 1 : 0 },
          { height: targetHeight + 'px', opacity: 1 },
        ],
        { duration: 280, easing: 'cubic-bezier(0.2, 0, 0, 1)' }
      );
      animRef.current = anim;
      anim.onfinish = () => {
        animRef.current = null;
        stateRef.current = 'open';
      };
    } else {
      stateRef.current = 'closing';
      setIsOpen(false);

      const anim = panel.animate(
        [
          { height: currentHeight + 'px', opacity: 1 },
          { height: '0px', opacity: 0 },
        ],
        { duration: 240, easing: 'cubic-bezier(0.2, 0, 0, 1)' }
      );
      animRef.current = anim;
      anim.onfinish = () => {
        details.open = false;
        animRef.current = null;
        stateRef.current = 'closed';
      };
    }
  };

  return (
    <details
      ref={detailsRef}
      id={item.id}
      className={`rounded-[14px] bg-white transition-shadow duration-200 ${
        isOpen
          ? 'shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--color-action)_45%,var(--color-rule))]'
          : 'shadow-card'
      }`}
    >
      <summary
        onClick={handleToggleClick}
        className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-[18px] font-display text-base font-semibold leading-[1.35] select-none [&::-webkit-details-marker]:hidden"
      >
        <span>{item.q}</span>
        <span
          aria-hidden="true"
          className={`relative h-6 w-6 flex-none rounded-full transition-colors duration-200 ${
            isOpen ? 'bg-action' : 'bg-wash'
          }`}
        >
          <span
            className={`absolute top-1/2 left-1/2 h-[1.75px] w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-sm transition-colors duration-200 ${
              isOpen ? 'bg-white' : 'bg-action'
            }`}
          />
          <span
            className={`absolute top-1/2 left-1/2 h-[1.75px] w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-sm transition-all duration-250 ease-out ${
              isOpen ? 'rotate-0 bg-white opacity-0' : 'rotate-90 bg-action opacity-100'
            }`}
          />
        </span>
      </summary>

      <div ref={panelRef} className="overflow-hidden">
        <p className="px-5 pb-[18px] text-[15px] leading-[1.55] text-muted">{item.a}</p>
      </div>
    </details>
  );
}

export function Faq() {
  const splitIndex = Math.ceil(FAQ_ITEMS.length / 2);
  const leftCol = FAQ_ITEMS.slice(0, splitIndex);
  const rightCol = FAQ_ITEMS.slice(splitIndex);

  return (
    <div id="preguntas" className="mx-auto mt-16 max-w-[1180px] px-6">
      <h3 className="mb-5 text-2xl">Preguntas frecuentes</h3>
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-x-6 md:gap-y-4">
        <div className="flex flex-col gap-3">
          {leftCol.map((item) => (
            <FaqAccordionItem key={item.q} item={item} />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {rightCol.map((item) => (
            <FaqAccordionItem key={item.q} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
