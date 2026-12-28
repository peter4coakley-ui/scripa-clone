/**
 * IDX Broker carousel widget for The Scripa Group homepage.
 *
 * The embed supplied by IDX Broker is:
 *
 *   <script charset="UTF-8" type="text/javascript"
 *           id="idxwidgetsrc-200399"
 *           src="https://listings.scripare.com/idx/widgets/200399"></script>
 *
 * The loader that URL serves reads the element whose id is
 * `idxwidgetsrc-<widgetId>`, pulls its runtime from
 * `//middleware.idxbroker.com/...` and injects an `<idx-listings-showcase>`
 * element in place of the script. It therefore only needs one real document,
 * which is this app. See `src/lib/idxListingsCarousel.ts` for the mount.
 *
 * To change which carousel appears on the homepage, replace the ID below with
 * the one from Design > Widgets > Carousel in the IDX Broker control panel.
 * Nothing else changes.
 */
export const IDX_CAROUSEL_WIDGET_ID = "200399";

export const IDX_CAROUSEL_SCRIPT_ID = `idxwidgetsrc-${IDX_CAROUSEL_WIDGET_ID}`;

export const IDX_CAROUSEL_SCRIPT_SRC = `https://listings.scripare.com/idx/widgets/${IDX_CAROUSEL_WIDGET_ID}`;