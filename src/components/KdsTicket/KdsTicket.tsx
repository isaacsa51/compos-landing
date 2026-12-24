import type { CSSProperties } from 'react';

export interface KdsItem {
  qty: number;
  name: string;
  note?: string;
}

export interface KdsTicketProps {
  table: string;
  order: string;
  timer: string;
  items: KdsItem[];
  action?: string;
  className?: string;
  style?: CSSProperties;
}

export function KdsTicket({
  table,
  order,
  timer,
  items,
  action = 'Preparar',
  className = '',
  style,
}: KdsTicketProps) {
  return (
    <div
      style={style}
      className={`w-[250px] overflow-hidden rounded-xl bg-white shadow-lift ${className}`}
    >
      <div className="flex items-center justify-between bg-[#BFDDEA] px-3.5 py-3 font-display text-lg font-bold leading-none text-ink">
        <span>{table}</span>
        <span className="inline-flex items-center gap-1.5">
          <span>{order}</span>
          <i className="rounded-full bg-[#E0524A] px-2 py-[3px] font-mono text-[11px] font-semibold not-italic leading-none text-white">
            {timer}
          </i>
        </span>
      </div>

      {items.map((item, i) => (
        <div
          key={i}
          className="grid grid-cols-[28px_1fr] gap-2.5 px-3.5 py-2.5 font-display text-base font-semibold leading-[1.2] text-ink"
        >
          <span className="grid h-7 place-items-center rounded-[6px] border-2 border-ink font-mono text-[13px] font-semibold leading-none">
            {item.qty}
          </span>
          <span>
            {item.name}
            {item.note ? (
              <small className="mt-0.5 block font-sans text-xs font-normal leading-[1.4] text-muted">
                {item.note}
              </small>
            ) : null}
          </span>
        </div>
      ))}

      <div className="mx-3.5 mt-2.5 mb-3.5 rounded-full py-2.5 text-center text-sm font-semibold text-ink shadow-[inset_0_0_0_1.5px_#9A9AA6]">
        {action}
      </div>
    </div>
  );
}
