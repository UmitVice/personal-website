"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { format } from "@/i18n/format";
import { enableMouseDrag, scrollPaddingStart, waitForScrollEnd } from "./drag";
import { RailDots } from "./rail-dots";

export interface RailItem {
  /** Id of the slide element, also used as a deep-link anchor. */
  id: string;
  /** Short name used by jump chips, dots and announcements. */
  label: string;
}

/**
 * Localized strings. Placeholders filled on the client: {index}, {label},
 * {count}, {first}, {last}.
 */
export interface RailLabels {
  jumpTo: string;
  previous: string;
  next: string;
  goTo: string;
  pagination: string;
  instructions: string;
  announceOne: string;
  announceRange: string;
  list: string;
}

interface RailProps {
  /** Accessible name of the carousel, e.g. "Independent products". */
  label: string;
  labels: RailLabels;
  items: readonly RailItem[];
  /** "feature" moves one large slide at a time; "compact" pages through visible cards. */
  variant: "feature" | "compact";
  showChips?: boolean;
  /** Server-rendered slides; each direct child must carry the matching item id. */
  children: ReactNode;
}

type Range = readonly [first: number, last: number];

const VISIBLE_RATIO = { feature: 0.55, compact: 0.9 } as const;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

/**
 * Horizontally scrolling carousel built on native scroll snapping.
 *
 * Content stays fully server-rendered and scrollable without JavaScript;
 * this island adds arrows, pagination dots, mouse dragging, keyboard
 * support, position state and screen-reader announcements.
 */
export function Rail({ label, labels, items, variant, showChips = false, children }: RailProps) {
  const trackId = useId();
  const hintId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const announceNext = useRef(false);
  const announceTimer = useRef<number | undefined>(undefined);
  const [range, setRange] = useState<Range>([0, 0]);
  const [ready, setReady] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const count = items.length;
  const [first, last] = range;
  const atStart = first <= 0;
  const atEnd = last >= count - 1;

  const scrollToIndex = useCallback(
    (index: number, behavior: ScrollBehavior = scrollBehavior()) => {
      const track = trackRef.current;
      const slide = track?.children[Math.min(Math.max(index, 0), count - 1)];
      if (!track || !(slide instanceof HTMLElement)) return;

      // Slides are positioned relative to the track (position: relative).
      track.scrollTo({ left: slide.offsetLeft - scrollPaddingStart(track), behavior });
    },
    [count],
  );

  const move = useCallback(
    (index: number) => {
      announceNext.current = true;
      scrollToIndex(index);
    },
    [scrollToIndex],
  );

  const pageSize = variant === "feature" ? 1 : Math.max(last - first + 1, 1);
  const previous = () => {
    if (!atStart) move(first - pageSize);
  };
  const next = () => {
    if (!atEnd) move(variant === "feature" ? first + 1 : last + 1);
  };

  // Track which slides are visible to drive the counter, dots, chips and buttons.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = Array.from(track.children);
    const ratios = new Map<Element, number>();
    const threshold = VISIBLE_RATIO[variant];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) ratios.set(entry.target, entry.intersectionRatio);

        const visible = slides.flatMap((slide, index) => ((ratios.get(slide) ?? 0) >= threshold ? [index] : []));
        const firstVisible = visible[0];
        const lastVisible = visible.at(-1);
        if (firstVisible === undefined || lastVisible === undefined) return;

        setRange([firstVisible, lastVisible]);
        setReady(true);

        // Announce once the smooth scroll settles, not on intermediate positions.
        if (announceNext.current) {
          window.clearTimeout(announceTimer.current);
          announceTimer.current = window.setTimeout(() => {
            announceNext.current = false;
            const item = items[firstVisible];
            setAnnouncement(
              variant === "feature" && item
                ? format(labels.announceOne, { label: item.label, index: firstVisible + 1, count })
                : format(labels.announceRange, { first: firstVisible + 1, last: lastVisible + 1, count }),
            );
          }, 400);
        }
      },
      { root: track, threshold: [0, threshold, 1] },
    );

    for (const slide of slides) observer.observe(slide);
    return () => {
      observer.disconnect();
      window.clearTimeout(announceTimer.current);
    };
  }, [count, items, labels, variant]);

  // Mouse drag; touch and trackpads scroll natively.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    return enableMouseDrag(track, {
      settleTo: (index) => {
        announceNext.current = true;
        scrollToIndex(index);
        return waitForScrollEnd(track);
      },
    });
  }, [scrollToIndex]);

  // Align the slide named in the URL hash, on load and on in-page navigation.
  useEffect(() => {
    const alignToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const index = items.findIndex((item) => item.id === id);
      if (index >= 0) scrollToIndex(index, "instant");
    };

    alignToHash();
    window.addEventListener("hashchange", alignToHash);
    return () => window.removeEventListener("hashchange", alignToHash);
  }, [items, scrollToIndex]);

  const onTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    const actions: Record<string, () => void> = {
      ArrowLeft: previous,
      ArrowRight: next,
      Home: () => move(0),
      End: () => move(count - 1),
    };
    const action = actions[event.key];
    if (!action) return;

    event.preventDefault();
    action();
  };

  const onChipClick = (event: MouseEvent<HTMLAnchorElement>, index: number, id: string) => {
    event.preventDefault();
    move(index);
    window.history.replaceState(null, "", `#${id}`);
  };

  const counter = variant === "feature" ? pad(first + 1) : `${pad(first + 1)}–${pad(last + 1)}`;

  return (
    <div
      className="rail"
      data-variant={variant}
      // Controls stay hidden until hydration, since they need JavaScript to work.
      data-ready={ready || undefined}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      {showChips && (
        <ul className="rail-chips" aria-label={labels.jumpTo}>
          {items.map((item, index) => (
            <li key={item.id}>
              <a
                className="rail-chip"
                href={`#${item.id}`}
                aria-controls={trackId}
                aria-current={index === first ? "true" : undefined}
                onClick={(event) => onChipClick(event, index, item.id)}
              >
                <span aria-hidden="true">{pad(index + 1)}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <p id={hintId} className="sr-only">
        {labels.instructions}
      </p>
      <div
        ref={trackRef}
        id={trackId}
        className="rail-track"
        role="group"
        aria-label={format(labels.list, { label })}
        aria-describedby={hintId}
        tabIndex={0}
        onKeyDown={onTrackKeyDown}
      >
        {children}
      </div>

      <div className="rail-footer">
        <RailDots
          items={items}
          first={first}
          last={last}
          trackId={trackId}
          label={labels.pagination}
          itemLabel={labels.goTo}
          onSelect={move}
        />

        <div className="rail-controls">
          <p className="rail-counter" aria-hidden="true">
            <span>{counter}</span> / {pad(count)}
          </p>
          <button
            type="button"
            className="rail-button"
            aria-controls={trackId}
            aria-disabled={atStart || undefined}
            aria-label={labels.previous}
            onClick={previous}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="rail-button"
            aria-controls={trackId}
            aria-disabled={atEnd || undefined}
            aria-label={labels.next}
            onClick={next}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
