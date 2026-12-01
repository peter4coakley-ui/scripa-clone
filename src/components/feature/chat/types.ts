export type ChatType = "liveChat" | "emailChat";

export interface ChatConfig {
  contactForm?: {
    enabled?: boolean;
    fields?: import("./PhoneField").ContactField[];
  };
  compliance?: {
    consentText?: string;
    showConsentCheckbox?: boolean;
    defaultConsentCheck?: boolean;
    consentRequired?: boolean;
    a2pConsentText?: string;
  };
  liveChat?: {
    feedbackMessage?: string;
    feedbackNote?: string;
    attachments?: {
      enabled?: boolean;
      maxFiles?: number;
      maxFileSizeBytes?: number;
      acceptedTypes?: string[];
    };
  };
}

export interface ChatAttachment {
  id: string;
  name?: string;
  status?: "uploading" | "uploaded" | "failed";
  progress?: number;
  failureText?: string;
  url?: string;
}

export interface ChatState {
  config?: ChatConfig | null;
  error?: { message?: string; field?: string; code?: string } | null;
  isOpen?: boolean;
  messages?: import("./MessageBubble").ChatMessage[];
  hasMoreHistory?: boolean;
  historyLoading?: boolean;
  agentTyping?: boolean;
  unreadCount?: number;
  canSend?: boolean;
  sendBlockedUntil?: string | null;
  captchaRequired?: boolean;
  captchaStatusMessage?: string;
  rateLimited?: boolean;
  connection?: "idle" | "connecting" | "connected" | "reconnecting" | "offline";
  showContactForm?: boolean;
  feedbackRequested?: boolean;
  feedbackSubmitted?: boolean;
  ended?: boolean;
  endedReason?: string;
  contactFormSubmitted?: boolean;
  requestState?: string;
  activeChatType?: ChatType | null;
  awaitingChatTypeSelection?: boolean;
  detectedCountry?: string | null;
  attachments?: ChatAttachment[];
}

export interface ChatClient {
  subscribe: (cb: (s: ChatState) => void) => () => void;
  setPanelOpen: (open: boolean) => void;
  open: () => Promise<void>;
  close: () => void;
  sendMessage: (payload: {
    text: string;
    attachments?: string[];
  }) => Promise<void>;
  setActiveChatType: (t: ChatType | null) => void;
  submitContactForm: (payload: Record<string, unknown>) => Promise<void>;
  sendFeedback: (f: "positive" | "negative") => Promise<void>;
  restartConversation: () => Promise<void>;
  loadOlderMessages: () => Promise<void>;
  uploadAttachment: (file: File) => Promise<void>;
  removeAttachment: (id: string) => void;
  setCaptchaAnchor: (el: HTMLElement) => void;
  reset: () => void;
}
