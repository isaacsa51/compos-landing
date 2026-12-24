import type { CSSProperties } from 'react';

export interface TicketSubtitle {
  text: string;
  bold?: boolean;
}

export interface TicketItem {
  label: string;
  price?: string;
  bold?: boolean;
  mods?: string[];
}

export interface TicketViewProps {
  title: string;
  subtitles?: (string | TicketSubtitle)[];
  items: TicketItem[];
  total?: { label: string; value: string };
  stamp?: string;
  className?: string;
  style?: CSSProperties;
}

export function TicketView({
  title,
  subtitles = [],
  items,
  total,
  stamp,
  className = '',
  style,
}: TicketViewProps) {
  return (
    <div
      style={style}
      className={`receipt-edge relative w-[240px] bg-white px-4 pt-4 pb-[22px] font-mono text-xs font-medium leading-[1.5] text-ink shadow-lift ${className}`}
    >
      <div className="text-center font-display text-[17px] font-bold leading-[1.2] tracking-[0.02em]">
        {title}
      </div>

      {subtitles.map((sub, i) => {
        const isObj = typeof sub === 'object' && sub !== null;
        const text = isObj ? sub.text : sub;
        return (
          <div key={i} className="text-center">
            {isObj && sub.bold ? <b>{text}</b> : text}
          </div>
        );
      })}

      <hr className="my-2 border-0 border-t border-dashed border-[color-mix(in_srgb,var(--color-ink)_40%,#fff)]" />

      {items.map((item, i) => (
        <div key={i}>
          <div className="flex justify-between gap-2">
            {item.bold ? <b>{item.label}</b> : <span>{item.label}</span>}
            {item.price ? <span>{item.price}</span> : null}
          </div>
          {item.mods?.map((mod, j) => (
            <div key={j} className="pl-3 text-muted">
              {mod}
            </div>
          ))}
        </div>
      ))}

      {total ? (
        <>
          <hr className="my-2 border-0 border-t border-dashed border-[color-mix(in_srgb,var(--color-ink)_40%,#fff)]" />
          <div className="flex justify-between gap-2 font-bold">
            <span>{total.label}</span>
            <span>{total.value}</span>
          </div>
        </>
      ) : null}

      {stamp ? (
        <div className="text-center">
          <span className="mt-1.5 inline-block border-[1.5px] border-ink px-1.5 py-0.5 font-bold">
            {stamp}
          </span>
        </div>
      ) : null}
    </div>
  );
}
