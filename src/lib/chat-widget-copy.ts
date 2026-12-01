// Site-owned chat presentation copy. The core owns welcome/feedback/form lines;
// this module owns the launcher, panel chrome, quick replies and status wording.

export const CHAT_COPY = {
  // Launcher tooltip / teaser bubble beside the closed launcher.
  teaser: "Have a question about a listing or the market? Chat with us.",
  launcherAriaLabel: "Open chat with The Scripa Group",

  // Panel chrome.
  panelTitle: "The Scripa Group",
  panelSubtitle: "Brewerton, NY · Typically replies shortly",
  closeAriaLabel: "Close chat",
  backAriaLabel: "Back",

  // Quick replies shown before the first visitor message.
  quickReplies: [
    {
      label: "Browse listings",
      value: "I'd like to browse your current listings.",
    },
    {
      label: "Get a home valuation",
      value: "Can I get a home valuation for my property?",
    },
    {
      label: "Book a showing",
      value: "I'd like to book a showing — how do I schedule one?",
    },
  ],

  // Composer.
  composerPlaceholder: "Type your message…",
  sendAriaLabel: "Send message",
  attachAriaLabel: "Attach a file",

  // Status wording (only shown when error is null).
  reconnecting: "Reconnecting…",
  offline: "You're offline — messages will send when you're back.",
  loadingConfig: "Loading chat…",
  retryLabel: "Try again",
  loadOlderLabel: "Load earlier messages",
  historyLoadingLabel: "Loading…",
  typingLabel: "Agent is typing…",
};
