import {
  IDX_CAROUSEL_SCRIPT_ID,
  IDX_CAROUSEL_SCRIPT_SRC,
  IDX_CAROUSEL_WIDGET_ID,
} from "@/lib/idxWidgets";

/**
 * IDX Broker listings carousel (homepage "Live from the MLS" section).
 *
 * This mounts the official embed directly into the React DOM:
 *
 *   <script id="idxwidgetsrc-200399"
 *           src="https://listings.scripare.com/idx/widgets/200399"></script>
 *
 * No iframe, no srcdoc, no separate HTML document, no innerHTML. The same
 * architecture that powers the homepage AI Smart Search widget is reused:
 *
 * 1. One widget instance for the life of the tab. The script lives inside a
 *    holder element that is parked off screen instead of destroyed, so route
 *    changes, StrictMode double mounts and re-renders never inject a second
 *    loader or a second Vue app.
 * 2. Property clicks leave the homepage as a full page in this tab. Anchors
 *    inside the widget, including anchors inside open shadow roots, are
 *    resolved against the IDX host and handed to `window.location.assign`.
 *    Nothing is fetched or injected back into the page.
 * 3. Height is natural. Because the widget lives in the page instead of a
 *    frame, it sizes itself. No fixed height, no nested scroll container and
 *    no clipping of the carousel controls.
 */

const IDX_HOST = "https://listings.scripare.com";
const SHOWCASE_TAG = "idx-listings-showcase";
const READY_TIMEOUT = 15000;

export type IdxCarouselStatus = "loading" | "ready" | "failed";

interface CarouselRecord {
  holder: HTMLDivElement;
  park: HTMLDivElement;
  status: IdxCarouselStatus;
  subscribers: Set<(status: IdxCarouselStatus) => void>;
  timer: number | null;
  observer: MutationObserver | null;
}

/** One holder per widget id, kept outside React's unmount path. */
const records = new Map<string, CarouselRecord>();

function setStatus(record: CarouselRecord, next: IdxCarouselStatus): void {
  if (record.status === next) return;
  record.status = next;
  record.subscribers.forEach((notify) => notify(next));
}

/**
 * The loader drops `<idx-listings-showcase>` into the holder and the Vue app
 * paints inside it. Waiting for actual content keeps the "live" pill honest
 * instead of flipping as soon as the empty custom element appears.
 */
function hasRendered(holder: HTMLElement): boolean {
  const showcase = holder.querySelector(SHOWCASE_TAG) as HTMLElement | null;

  if (showcase) {
    if (showcase.childElementCount > 0) return true;
    const shadow = showcase.shadowRoot;
    if (shadow && shadow.childElementCount > 0) return true;
    return showcase.getBoundingClientRect().height > 80;
  }

  return Array.from(holder.children).some((child) => {
    const tag = child.tagName.toLowerCase();
    return tag !== "script" && tag !== "style" && tag !== "link";
  });
}

function injectScript(record: CarouselRecord): void {
  const { holder } = record;

  if (holder.querySelector(`script#${IDX_CAROUSEL_SCRIPT_ID}`)) return;

  // Never allow two loaders with the same id in the document.
  const duplicate = document.getElementById(IDX_CAROUSEL_SCRIPT_ID);
  if (duplicate && duplicate.parentElement !== holder) duplicate.remove();

  const script = document.createElement("script");
  script.id = IDX_CAROUSEL_SCRIPT_ID;
  script.setAttribute("charset", "UTF-8");
  script.type = "text/javascript";
  script.src = IDX_CAROUSEL_SCRIPT_SRC;
  script.async = true;
  script.addEventListener("error", () => setStatus(record, "failed"));
  holder.appendChild(script);
}

/**
 * A click on any listing, or on the widget's own "view all" link, must open as
 * a full page in this tab. Clicks are read from `composedPath()` so anchors
 * rendered inside a shadow root are handled too.
 */
function onCapturedClick(event: MouseEvent, record: CarouselRecord): void {
  let anchor: HTMLAnchorElement | null = null;

  for (const node of event.composedPath()) {
    if (node === record.holder) break;
    if (node instanceof HTMLAnchorElement) {
      anchor = node;
      break;
    }
  }

  if (!anchor) return;

  const href = anchor.getAttribute("href") ?? "";
  if (!href || /^(#|javascript:|tel:|mailto:)/i.test(href)) return;

  let resolved: string;
  try {
    resolved = new URL(href, `${IDX_HOST}/`).toString();
  } catch {
    return;
  }

  if (!/^https?:\/\//i.test(resolved)) return;

  // Always the top level tab, even if the widget asked for a new window.
  event.preventDefault();
  event.stopPropagation();
  window.location.assign(resolved);
}

function createRecord(): CarouselRecord {
  const park = document.createElement("div");
  park.setAttribute("aria-hidden", "true");
  // Park at the real viewport width, never a collapsed box. A widget that
  // measures itself while parked otherwise keeps that squashed grid once it is
  // moved onto the page, which is what clips cards on phones.
  const parkWidth = Math.max(360, Math.min(window.innerWidth || 1280, 1280));
  park.style.cssText = `position:absolute;left:-10000px;top:0;width:${parkWidth}px;max-width:100vw;overflow:hidden;pointer-events:none;`;

  const holder = document.createElement("div");
  holder.setAttribute("data-idx-listings-carousel-holder", "");
  holder.style.width = "100%";
  holder.style.minWidth = "0";

  park.appendChild(holder);
  document.body.appendChild(park);

  const record: CarouselRecord = {
    holder,
    park,
    status: "loading",
    subscribers: new Set(),
    timer: null,
    observer: null,
  };

  holder.addEventListener("click", (event) => onCapturedClick(event, record), true);

  record.observer = new MutationObserver(() => {
    if (record.status !== "ready" && hasRendered(holder)) {
      setStatus(record, "ready");
      if (record.timer !== null) {
        window.clearTimeout(record.timer);
        record.timer = null;
      }
    }
  });
  record.observer.observe(holder, { childList: true, subtree: true });

  injectScript(record);

  record.timer = window.setTimeout(() => {
    if (record.status === "loading" && !hasRendered(holder)) setStatus(record, "failed");
  }, READY_TIMEOUT);

  return record;
}

/**
 * Mount the carousel into `container` and report its load status.
 * Returns a cleanup that parks the same widget instance off screen.
 */
export function mountIdxListingsCarousel(
  container: HTMLElement,
  onStatus: (status: IdxCarouselStatus) => void,
): () => void {
  let record = records.get(IDX_CAROUSEL_WIDGET_ID);
  if (!record) {
    record = createRecord();
    records.set(IDX_CAROUSEL_WIDGET_ID, record);
  }

  const active = record;
  active.subscribers.add(onStatus);
  onStatus(active.status);

  container.appendChild(active.holder);

  // One resize after mounting lets the widget re-measure the real column.
  window.requestAnimationFrame(() => {
    window.dispatchEvent(new Event("resize"));
  });

  // The widget may have finished painting while it was parked.
  if (active.status !== "ready" && hasRendered(active.holder)) {
    setStatus(active, "ready");
  }

  return () => {
    active.subscribers.delete(onStatus);
    if (active.holder.parentElement !== active.park) {
      active.park.appendChild(active.holder);
    }
  };
}

/** Tear the widget down so the next mount boots a clean instance. */
export function retryIdxListingsCarousel(): void {
  const record = records.get(IDX_CAROUSEL_WIDGET_ID);
  if (!record) return;

  if (record.observer) {
    record.observer.disconnect();
    record.observer = null;
  }
  if (record.timer !== null) {
    window.clearTimeout(record.timer);
    record.timer = null;
  }

  record.holder.replaceChildren();
  records.delete(IDX_CAROUSEL_WIDGET_ID);

  const stale = document.getElementById(IDX_CAROUSEL_SCRIPT_ID);
  if (stale) stale.remove();
}