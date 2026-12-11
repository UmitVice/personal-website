"use client";

import { type KeyboardEvent, useRef } from "react";
import { format } from "@/i18n/format";
import type { RailItem } from "./rail";

interface RailDotsProps {
  items: readonly RailItem[];
  /** First and last slide currently in view. */
  first: number;
  last: number;
  trackId: string;
  /** Accessible name of the dot group. */
  label: string;
  /** Per-dot label template with {index} and {label}. */
  itemLabel: string;
  onSelect: (index: number) => void;
}

/**
 * One dot per slide: shows how many there are and which are in view.
 * Roving tabindex keeps the group a single tab stop; arrow keys move along it.
 */
export function RailDots({ items, first, last, trackId, label, itemLabel, onSelect }: RailDotsProps) {
  const listRef = useRef<HTMLDivElement>(null);

  const focusDot = (index: number) => {
    const dot = listRef.current?.children[index];
    if (dot instanceof HTMLElement) dot.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = Array.from(listRef.current?.children ?? []).indexOf(document.activeElement as Element);
    if (current < 0) return;

    const targets: Record<string, number> = {
      ArrowLeft: Math.max(current - 1, 0),
      ArrowRight: Math.min(current + 1, items.length - 1),
      Home: 0,
      End: items.length - 1,
    };
    const target = targets[event.key];
    if (target === undefined) return;

    event.preventDefault();
    focusDot(target);
    onSelect(target);
  };

  return (
    <div ref={listRef} className="rail-dots" role="group" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          className="rail-dot"
          aria-controls={trackId}
          aria-current={index === first ? "true" : undefined}
          aria-label={format(itemLabel, { index: index + 1, label: item.label })}
          data-in-view={(index >= first && index <= last) || undefined}
          tabIndex={index === first ? 0 : -1}
          onClick={() => onSelect(index)}
        >
          <span aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
