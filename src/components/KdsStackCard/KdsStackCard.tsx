import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { TicketView, type TicketViewProps } from '../TicketView/TicketView';
import { KdsTicket, type KdsTicketProps } from '../KdsTicket/KdsTicket';

type ComandaEntry =
  | { type: 'ticket'; data: TicketViewProps }
  | { type: 'kds'; data: KdsTicketProps };

const COMANDAS: ComandaEntry[] = [
  {
    type: 'ticket',
    data: {
      title: 'COMANDA',
      subtitles: [
        { text: 'Mesa A2 · #A-0005', bold: true },
        { text: 'Estación 1 · 12:41 · Entrante' },
      ],
      items: [
        { label: '1 Ensalada caprese', bold: true },
        { label: '1 Risotto ai funghi', bold: true, mods: ['+ Extra parmesano', '+ Agregar pollo'] },
      ],
    },
  },
  {
    type: 'kds',
    data: {
      table: 'A2',
      order: '#A-0005',
      timer: '1:08',
      items: [
        { qty: 1, name: 'Ensalada caprese' },
        { qty: 1, name: 'Risotto ai funghi', note: 'Extra parmesano · Agregar pollo' },
      ],
    },
  },
  {
    type: 'ticket',
    data: {
      title: 'COMANDA',
      subtitles: [
        { text: 'Mesa 08 · #A-0007', bold: true },
        { text: 'Estación 2 · 12:44 · Postres' },
      ],
      items: [
        { label: '2 Affogato al caffè', bold: true },
        { label: '1 Tiramisú', bold: true },
      ],
    },
  },
  {
    type: 'kds',
    data: {
      table: 'B1',
      order: '#A-0008',
      timer: '0:21',
      items: [
        { qty: 1, name: 'Pizza quattro formaggi', note: 'Individual 30 cm' },
        { qty: 2, name: 'Sprite' },
      ],
    },
  },
];

interface StackItem {
  uid: number;
  entry: ComandaEntry;
  rot: string;
  exiting: boolean;
}

const SLOT = 140;

export function KdsStackCard() {
  const nextUid = useRef(1);
  const nextIdx = useRef(1);
  const [items, setItems] = useState<StackItem[]>([
    { uid: 0, entry: COMANDAS[0], rot: '-1.2deg', exiting: false },
  ]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timeouts: number[] = [];

    const intervalId = window.setInterval(() => {
      const uid = nextUid.current++;
      const entry = COMANDAS[nextIdx.current++ % COMANDAS.length];
      const rot = (Math.random() * 4 - 2).toFixed(1) + 'deg';

      setItems((prev) => {
        const active = prev.filter((item) => !item.exiting);
        const updated = [...prev, { uid, entry, rot, exiting: false }];

        if (active.length >= 2) {
          const toExit = active[0].uid;
          const t = window.setTimeout(() => {
            setItems((curr) => curr.filter((c) => c.uid !== toExit));
          }, 650);
          timeouts.push(t);
          return updated.map((c) => (c.uid === toExit ? { ...c, exiting: true } : c));
        }

        return updated;
      });
    }, 2600);

    return () => {
      window.clearInterval(intervalId);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const activeItems = items.filter((i) => !i.exiting);

  return (
    <article className="col-span-12 flex flex-col overflow-hidden rounded-2xl bg-white shadow-card lg:col-span-6">
      <div className="flex flex-col gap-2 px-8 pt-8 pb-5">
        <h3 className="text-[22px]">Comandas KDS o impresora térmica</h3>
        <p className="text-[15px] text-muted">
          Envía por estación a una pantalla KDS táctil o imprime directo en térmica vía red local.
        </p>
      </div>
      <div className="relative mt-auto min-h-[420px] overflow-hidden bg-wash">
        <div className="absolute inset-0 overflow-hidden" aria-live="off">
          {items.map((item) => {
            const activeIdx = activeItems.findIndex((a) => a.uid === item.uid);
            const k = activeIdx === -1 ? 2 : activeItems.length - 1 - activeIdx;
            const x = item.exiting ? '460px' : (k === 0 ? -SLOT : SLOT) + 'px';
            const style = {
              '--x': x,
              '--rot': item.rot,
              zIndex: item.exiting ? 1 : 10 - k,
            } as CSSProperties;

            const slotClass = `kds-card-slot is-enter ${item.exiting ? 'is-exit' : ''}`;

            return item.entry.type === 'ticket' ? (
              <TicketView
                key={item.uid}
                {...item.entry.data}
                className={slotClass}
                style={style}
              />
            ) : (
              <KdsTicket
                key={item.uid}
                {...item.entry.data}
                className={slotClass}
                style={style}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
}
