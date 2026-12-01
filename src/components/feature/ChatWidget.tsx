import { useCallback, useEffect, useRef, useState } from "react";
import { loadChatCore, CHAT_WIDGET_CONFIG } from "@/lib/chat-widget-config";
import { CHAT_COPY } from "@/lib/chat-widget-copy";
import { ContactForm } from "./chat/ContactForm";
import { MessageBubble } from "./chat/MessageBubble";
import type { ChatClient, ChatState } from "./chat/types";

export default function ChatWidget() {
  const [state, setState] = useState<ChatState>({});
  const [client, setClient] = useState<ChatClient | null>(null);
  const [text, setText] = useState("");
  const [showQuick, setShowQuick] = useState(true);
  const [teaserSeen, setTeaserSeen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const unsubRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(true);

  const open = state.isOpen ?? false;

  /* create client once */
  useEffect(() => {
    mountedRef.current = true;
    let cancelled = false;
    (async () => {
      try {
        const mod = await loadChatCore(CHAT_WIDGET_CONFIG.coreUrl);
        if (cancelled || !mountedRef.current) return;
        const createChatClient =
          mod.createChatClient ?? mod.default?.createChatClient;
        const chat: ChatClient = createChatClient({
          locationId: CHAT_WIDGET_CONFIG.locationId,
          widgetId: CHAT_WIDGET_CONFIG.chatWidgetId,
          marketplaceUrl: CHAT_WIDGET_CONFIG.marketplaceUrl,
          source: CHAT_WIDGET_CONFIG.source,
        });
        if (cancelled || !mountedRef.current) {
          chat.close();
          return;
        }
        unsubRef.current = chat.subscribe(setState);
        setClient(chat);
      } catch {
        /* core load failure handled via error state if any */
      }
    })();
    return () => {
      cancelled = true;
      mountedRef.current = false;
      unsubRef.current?.();
      unsubRef.current = null;
    };
  }, []);

  /* captcha anchor once panel renders */
  useEffect(() => {
    if (client && open && panelRef.current) {
      client.setCaptchaAnchor(panelRef.current);
    }
  }, [client, open]);

  /* autoscroll thread */
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [state.messages, state.agentTyping, open]);

  /* hide quick replies after first visitor message */
  useEffect(() => {
    const hasOutbound = state.messages?.some((m) => m.direction === "outbound");
    if (hasOutbound) setShowQuick(false);
  }, [state.messages]);

  const handleLauncher = useCallback(async () => {
    setTeaserSeen(true);
    if (!client) return;
    client.setPanelOpen(true);
    try {
      await client.open();
    } catch {
      /* error surfaced via state */
    }
  }, [client]);

  const handleClose = useCallback(() => {
    client?.close();
  }, [client]);

  const handleSend = useCallback(async () => {
    if (!client || !state.canSend) return;
    const uploading = state.attachments?.some((a) => a.status === "uploading");
    if (uploading) return;
    const ready =
      state.attachments
        ?.filter((a) => a.status === "uploaded")
        .map((a) => a.url) ?? [];
    const trimmed = text.trim();
    if (!trimmed && ready.length === 0) return;
    setText("");
    await client.sendMessage({ text: trimmed, attachments: ready });
  }, [client, state.canSend, state.attachments, text]);

  const handleQuickReply = useCallback(
    (value: string) => {
      setShowQuick(false);
      if (client && state.canSend) {
        client.sendMessage({ text: value, attachments: [] });
      } else {
        setText(value);
      }
    },
    [client, state.canSend],
  );

  const handleFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (f && client) client.uploadAttachment(f);
      if (fileRef.current) fileRef.current.value = "";
    },
    [client],
  );

  const uploading = state.attachments?.some((a) => a.status === "uploading");
  const canSendNow = !!state.canSend && !uploading && !state.captchaRequired;
  const hasConfig = !!state.config;
  const showLoading = !hasConfig && !state.error;
  const attachmentsCfg = state.config?.liveChat?.attachments;
  const showAttach = attachmentsCfg?.enabled;
  const showQuickReplies =
    showQuick &&
    !state.showContactForm &&
    !state.feedbackRequested &&
    !state.feedbackSubmitted &&
    !state.ended &&
    !state.messages?.some((m) => m.direction === "outbound");

  return (
    <>
      {/* Launcher */}
      {!open && (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 md:bottom-6 md:right-6">
          {!teaserSeen && (
            <button
              onClick={handleLauncher}
              className="max-w-[15rem] rounded-2xl rounded-br-sm bg-background-50 px-4 py-2.5 text-sm text-foreground-900 shadow-lg ring-1 ring-foreground-900/10"
            >
              {CHAT_COPY.teaser}
            </button>
          )}
          <button
            onClick={handleLauncher}
            aria-label={CHAT_COPY.launcherAriaLabel}
            data-magnetic="0.15"
            className="magnetic relative flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 text-background-50 shadow-xl transition-colors hover:bg-primary-600"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            {!!state.unreadCount && state.unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground-950 px-1 text-[10px] font-bold text-background-50">
                {state.unreadCount}
              </span>
            )}
          </button>
        </div>
      )}

      {/* Panel */}
      {open && (
        <div
          ref={panelRef}
          className="fixed bottom-5 right-5 z-50 flex w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl bg-background-50 shadow-2xl ring-1 ring-foreground-900/10 md:bottom-6 md:right-6"
          style={{ height: "min(640px, 100dvh - 7rem)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-primary-500 px-4 py-3.5 text-background-50">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-background-50/20 text-sm font-bold">
                SG
              </div>
              <div>
                <div className="text-sm font-semibold leading-tight">
                  {CHAT_COPY.panelTitle}
                </div>
                <div className="text-[11px] opacity-80">
                  {CHAT_COPY.panelSubtitle}
                </div>
              </div>
            </div>
            <button
              onClick={handleClose}
              aria-label={CHAT_COPY.closeAriaLabel}
              className="rounded-full p-1.5 transition-colors hover:bg-background-50/15"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="flex min-h-0 flex-1 flex-col">
            {showLoading && (
              <div className="flex flex-1 items-center justify-center text-sm text-foreground-500">
                {CHAT_COPY.loadingConfig}
              </div>
            )}

            {state.error && !hasConfig && (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="text-sm text-foreground-700">
                  {state.error.message}
                </p>
                <button
                  onClick={() => client?.open()}
                  className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-background-50 hover:bg-primary-600"
                >
                  {CHAT_COPY.retryLabel}
                </button>
              </div>
            )}

            {hasConfig && state.awaitingChatTypeSelection && (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-sm text-foreground-700">
                  How would you like to chat?
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => client?.setActiveChatType("liveChat")}
                    className="rounded-lg bg-primary-500 px-5 py-3 text-sm font-semibold text-background-50 hover:bg-primary-600"
                  >
                    Live Chat
                  </button>
                  <button
                    onClick={() => client?.setActiveChatType("emailChat")}
                    className="rounded-lg border border-foreground-900/15 px-5 py-3 text-sm font-semibold text-foreground-900 hover:bg-background-100"
                  >
                    SMS / Email
                  </button>
                </div>
              </div>
            )}

            {hasConfig && state.activeChatType === "emailChat" && (
              <>
                {state.contactFormSubmitted ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                    <p className="text-sm text-foreground-700">
                      Thanks — we'll be in touch shortly.
                    </p>
                    <button
                      onClick={() => client?.restartConversation()}
                      className="rounded-lg border border-foreground-900/15 px-4 py-2 text-sm font-semibold hover:bg-background-100"
                    >
                      Start again
                    </button>
                  </div>
                ) : (
                  <div className="min-h-0 flex-1 overflow-y-auto">
                    <ContactForm state={state} chat={client!} />
                  </div>
                )}
              </>
            )}

            {hasConfig && state.activeChatType === "liveChat" && (
              <>
                {/* Thread */}
                <div
                  ref={threadRef}
                  className="min-h-0 flex-1 overflow-y-auto px-3 py-3"
                >
                  {state.hasMoreHistory && (
                    <div className="mb-2 flex justify-center">
                      <button
                        onClick={() => client?.loadOlderMessages()}
                        disabled={state.historyLoading}
                        className="rounded-full bg-background-100 px-3 py-1.5 text-xs font-medium text-foreground-700 hover:bg-background-200 disabled:opacity-50"
                      >
                        {state.historyLoading
                          ? CHAT_COPY.historyLoadingLabel
                          : CHAT_COPY.loadOlderLabel}
                      </button>
                    </div>
                  )}
                  {state.messages?.map((m, i) => (
                    <MessageBubble key={i} msg={m} />
                  ))}
                  {state.agentTyping && (
                    <div className="flex items-center gap-1 px-2 py-1.5">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground-400 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground-400 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground-400" />
                    </div>
                  )}

                  {/* Quick replies */}
                  {showQuickReplies && (
                    <div className="mb-2 flex flex-wrap gap-2">
                      {CHAT_COPY.quickReplies.map((qr) => (
                        <button
                          key={qr.label}
                          onClick={() => handleQuickReply(qr.value)}
                          className="rounded-full border border-primary-500/40 bg-primary-500/5 px-3 py-1.5 text-xs font-medium text-primary-600 hover:bg-primary-500/10"
                        >
                          {qr.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Cards */}
                  {state.showContactForm && (
                    <div className="my-2 rounded-xl border border-foreground-900/10 bg-background-100 p-1">
                      <ContactForm state={state} chat={client!} />
                    </div>
                  )}

                  {state.feedbackRequested && !state.feedbackSubmitted && (
                    <div className="my-2 flex flex-col items-center gap-2 rounded-xl bg-background-100 p-4 text-center">
                      <p className="text-sm text-foreground-700">
                        {state.config?.liveChat?.feedbackMessage ??
                          "How did we do?"}
                      </p>
                      <div className="flex gap-3">
                        <button
                          onClick={() => client?.sendFeedback("positive")}
                          className="rounded-full bg-background-50 p-2.5 text-lg shadow ring-1 ring-foreground-900/10 hover:bg-background-200"
                          aria-label="Thumbs up"
                        >
                          👍
                        </button>
                        <button
                          onClick={() => client?.sendFeedback("negative")}
                          className="rounded-full bg-background-50 p-2.5 text-lg shadow ring-1 ring-foreground-900/10 hover:bg-background-200"
                          aria-label="Thumbs down"
                        >
                          👎
                        </button>
                      </div>
                    </div>
                  )}

                  {state.feedbackSubmitted && (
                    <div className="my-2 flex flex-col items-center gap-2 rounded-xl bg-background-100 p-4 text-center">
                      <p className="text-sm text-foreground-700">
                        {state.config?.liveChat?.feedbackNote ??
                          "Thanks for your feedback."}
                      </p>
                      <button
                        onClick={() => client?.restartConversation()}
                        className="rounded-lg border border-foreground-900/15 px-4 py-2 text-sm font-semibold hover:bg-background-200"
                      >
                        Start a new chat
                      </button>
                    </div>
                  )}

                  {state.ended && !state.feedbackRequested && (
                    <div className="my-2 flex justify-center">
                      <button
                        onClick={() => client?.restartConversation()}
                        className="rounded-lg border border-foreground-900/15 px-4 py-2 text-sm font-semibold hover:bg-background-200"
                      >
                        Start a new chat
                      </button>
                    </div>
                  )}
                </div>

                {/* Status line */}
                {state.error && (
                  <div className="px-4 py-1.5 text-xs text-primary-600">
                    {state.error.message}
                  </div>
                )}
                {!state.error && state.connection === "reconnecting" && (
                  <div className="px-4 py-1.5 text-xs text-foreground-500">
                    {CHAT_COPY.reconnecting}
                  </div>
                )}
                {!state.error && state.connection === "offline" && (
                  <div className="px-4 py-1.5 text-xs text-foreground-500">
                    {CHAT_COPY.offline}
                  </div>
                )}
                {state.captchaRequired && (
                  <div className="px-4 py-1.5 text-xs text-foreground-500">
                    {state.captchaStatusMessage ??
                      "Please complete the verification."}
                  </div>
                )}

                {/* Attachment chips */}
                {state.attachments && state.attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2 px-3 pb-1.5">
                    {state.attachments.map((a) => (
                      <div
                        key={a.id}
                        className="flex items-center gap-2 rounded-lg bg-background-100 px-2.5 py-1.5 text-xs"
                      >
                        <span className="max-w-[8rem] truncate">{a.name}</span>
                        {a.status === "uploading" && (
                          <span className="text-foreground-500">
                            {Math.round((a.progress ?? 0) * 100)}%
                          </span>
                        )}
                        {a.status === "failed" && (
                          <span className="text-primary-500">
                            {a.failureText ?? "failed"}
                          </span>
                        )}
                        <button
                          onClick={() => client?.removeAttachment(a.id)}
                          className="text-foreground-500 hover:text-foreground-900"
                          aria-label="Remove attachment"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Composer */}
                {!state.showContactForm &&
                  !state.feedbackRequested &&
                  !state.feedbackSubmitted &&
                  !state.ended && (
                    <div className="flex items-end gap-2 border-t border-foreground-900/10 p-3">
                      {showAttach && (
                        <>
                          <button
                            onClick={() => fileRef.current?.click()}
                            aria-label={CHAT_COPY.attachAriaLabel}
                            disabled={
                              (state.attachments?.length ?? 0) >=
                              (attachmentsCfg?.maxFiles ?? 1)
                            }
                            className="shrink-0 rounded-full p-2 text-foreground-600 hover:bg-background-100 disabled:opacity-40"
                          >
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                            </svg>
                          </button>
                          <input
                            ref={fileRef}
                            type="file"
                            className="hidden"
                            accept={attachmentsCfg?.acceptedTypes?.join(",")}
                            onChange={handleFile}
                          />
                        </>
                      )}
                      <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                          }
                        }}
                        placeholder={CHAT_COPY.composerPlaceholder}
                        rows={1}
                        className="max-h-28 flex-1 resize-none rounded-2xl border border-foreground-900/15 bg-background-50 px-3.5 py-2.5 text-sm outline-none focus:border-primary-500"
                      />
                      <button
                        onClick={handleSend}
                        disabled={!canSendNow}
                        aria-label={CHAT_COPY.sendAriaLabel}
                        className="shrink-0 rounded-full bg-primary-500 p-2.5 text-background-50 transition-colors hover:bg-primary-600 disabled:opacity-40"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                      </button>
                    </div>
                  )}
              </>
            )}

            {hasConfig &&
              !state.activeChatType &&
              !state.awaitingChatTypeSelection && (
                <div className="flex flex-1 items-center justify-center text-sm text-foreground-500">
                  {CHAT_COPY.loadingConfig}
                </div>
              )}
          </div>
        </div>
      )}
    </>
  );
}
