/**
 * Mouse drag-to-scroll for a scroll-snap track. Touch and trackpads already
 * scroll natively, so only mouse pointers are handled. Snapping is paused
 * while dragging and handed back once the settle animation has finished.
 */

const DRAG_THRESHOLD = 6;
/** A drag this long moves at least one slide even if it ends near the start. */
const FLICK_DISTANCE = 40;
/** Clicks this soon after a drag are swallowed so links do not fire. */
const CLICK_GUARD_MS = 80;

export function scrollPaddingStart(track: HTMLElement): number {
  return Number.parseFloat(getComputedStyle(track).getPropertyValue("scroll-padding-left")) || 0;
}

export function nearestSlide(track: HTMLElement): number {
  const padding = scrollPaddingStart(track);
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  Array.from(track.children).forEach((child, index) => {
    if (!(child instanceof HTMLElement)) return;
    const distance = Math.abs(child.offsetLeft - padding - track.scrollLeft);
    if (distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });
  return best;
}

interface DragOptions {
  /** Scrolls to a slide and resolves when the scroll has settled. */
  settleTo: (index: number) => Promise<void>;
}

export function enableMouseDrag(track: HTMLElement, { settleTo }: DragOptions): () => void {
  let drag: { pointerId: number; startX: number; startScroll: number; startIndex: number; moved: boolean } | null =
    null;
  let lastDragEnd = 0;

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      startIndex: nearestSlide(track),
      moved: false,
    };
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      drag.moved = true;
      track.setPointerCapture(event.pointerId);
      track.dataset.dragging = "true";
      window.getSelection()?.removeAllRanges();
    }
    track.scrollLeft = drag.startScroll - delta;
  };

  const onPointerEnd = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const { moved, startX, startIndex } = drag;
    drag = null;
    if (!moved) return;

    lastDragEnd = performance.now();
    const delta = event.type === "pointercancel" ? 0 : event.clientX - startX;
    const count = track.children.length;
    let target = nearestSlide(track);
    if (target === startIndex && Math.abs(delta) > FLICK_DISTANCE) target += delta < 0 ? 1 : -1;
    target = Math.min(Math.max(target, 0), count - 1);

    void settleTo(target).then(() => {
      delete track.dataset.dragging;
    });
  };

  const onClickCapture = (event: MouseEvent) => {
    if (performance.now() - lastDragEnd < CLICK_GUARD_MS) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const onDragStart = (event: DragEvent) => event.preventDefault();

  track.addEventListener("pointerdown", onPointerDown);
  track.addEventListener("pointermove", onPointerMove);
  track.addEventListener("pointerup", onPointerEnd);
  track.addEventListener("pointercancel", onPointerEnd);
  track.addEventListener("click", onClickCapture, true);
  track.addEventListener("dragstart", onDragStart);

  return () => {
    track.removeEventListener("pointerdown", onPointerDown);
    track.removeEventListener("pointermove", onPointerMove);
    track.removeEventListener("pointerup", onPointerEnd);
    track.removeEventListener("pointercancel", onPointerEnd);
    track.removeEventListener("click", onClickCapture, true);
    track.removeEventListener("dragstart", onDragStart);
  };
}

/** Resolves on `scrollend`, with a timeout for browsers that lack the event. */
export function waitForScrollEnd(track: HTMLElement, timeout = 700): Promise<void> {
  return new Promise((resolve) => {
    const done = () => {
      window.clearTimeout(timer);
      track.removeEventListener("scrollend", done);
      resolve();
    };
    const timer = window.setTimeout(done, timeout);
    track.addEventListener("scrollend", done, { once: true });
  });
}
