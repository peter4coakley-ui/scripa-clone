export interface ChatMessage {
  body?: string;
  direction?: "inbound" | "outbound" | "system";
  status?: "pending" | "sent" | "failed";
  dateAdded?: string;
  attachments?: string[];
}

const mediaKind = (u: string) => {
  if (/\.(mp4|mov|webm)(\?|$)/i.test(u)) return "video";
  if (/\.(mp3|m4a|wav|ogg)(\?|$)/i.test(u)) return "audio";
  if (/\.(png|jpe?g|gif|webp|heic)(\?|$)/i.test(u)) return "image";
  return "file";
};

const fmtTime = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
};

export function MessageBubble({ msg }: { msg: ChatMessage }) {
  const dir = msg.direction ?? "outbound";
  if (dir === "system") {
    return (
      <div className="my-2 text-center text-xs text-foreground-500">
        {msg.body}
      </div>
    );
  }
  const inbound = dir === "inbound";
  const pending = msg.status === "pending";
  const failed = msg.status === "failed";
  return (
    <div className={`flex ${inbound ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          inbound
            ? "bg-background-100 text-foreground-950"
            : "bg-primary-500 text-background-50"
        } ${pending ? "opacity-60" : ""} ${failed ? "ring-1 ring-primary-500" : ""}`}
      >
        {msg.body && <p>{msg.body}</p>}
        {msg.attachments?.map((u, i) => {
          const k = mediaKind(u);
          if (k === "image")
            return (
              <img
                key={i}
                src={u}
                alt=""
                className="mt-1 max-h-40 rounded-lg"
              />
            );
          if (k === "video")
            return (
              <video
                key={i}
                src={u}
                controls
                className="mt-1 max-h-40 rounded-lg"
              />
            );
          if (k === "audio")
            return <audio key={i} src={u} controls className="mt-1 w-full" />;
          return (
            <a
              key={i}
              href={u}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block underline"
            >
              {u.split("/").pop() || "file"}
            </a>
          );
        })}
        {msg.dateAdded && (
          <div className="mt-1 text-[10px] opacity-60">
            {fmtTime(msg.dateAdded)}
          </div>
        )}
        {failed && (
          <div className="mt-1 text-[10px] text-primary-300">
            Failed to send
          </div>
        )}
      </div>
    </div>
  );
}
