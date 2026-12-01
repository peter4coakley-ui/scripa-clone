// Chat widget integration config. Values come from the connected widget
// selection and must not be derived or substituted.
export const CHAT_WIDGET_CONFIG = {
  chatWidgetId: "6b0e57da90610acc78b3c16e",
  locationId: "5DLmqLerc80g3FsUQySy",
  coreUrl: "https://widgets.leadconnectorhq.com/chat-widget-core/core.esm.js",
  marketplaceUrl: "https://services.leadconnectorhq.com",
  source: "ai-studio-native",
  chatType: "liveChat" as const,
};

let corePromise: Promise<any> | null = null;

/** Lazily import the headless chat core, caching the module promise. */
export const loadChatCore = (url: string) =>
  (corePromise ??= import(/* @vite-ignore */ url));
