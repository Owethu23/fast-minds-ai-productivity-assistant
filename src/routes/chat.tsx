import { useState, useRef, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2, SendHorizonal, Trash2 } from "lucide-react";

import { AppShell, PageHeader, Disclaimer } from "@/components/workspace";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useAi } from "@/lib/use-ai";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chat Assistant — Fast Minds AI Productivity" },
      {
        name: "description",
        content:
          "An interactive workplace assistant for quick drafting, rewriting, explaining, and decision support.",
      },
      { property: "og:title", content: "AI Chat Assistant — Fast Minds AI Productivity" },
      {
        property: "og:description",
        content: "Chat with a workplace assistant built for professional tasks.",
      },
    ],
  }),
  component: ChatPage,
});

const SYSTEM =
  "You are Fast Minds, a workplace productivity assistant for professionals. Be concise, practical, and structured — use short paragraphs or bullets. Ask a clarifying question when the request is ambiguous. Never fabricate facts, figures, or sources; say when you are unsure. Decline requests involving sensitive personal or regulated data.";

const starters = [
  "Rewrite this message to sound more confident",
  "Help me prepare for a difficult 1:1",
  "Turn these bullets into a status update",
  "What questions should I ask this vendor?",
];

type Msg = { role: "user" | "assistant"; content: string };

function ChatPage() {
  const { converse, loading } = useAi();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    const reply = await converse(SYSTEM, next);
    if (reply) setMessages([...next, { role: "assistant", content: reply }]);
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Instrument 05"
        title="AI Chat Assistant"
        description="An interactive workplace assistant for the small asks between the big ones — rewriting, explaining, preparing, and deciding."
      />

      <div className="flex h-[62vh] min-h-[420px] flex-col overflow-hidden rounded-[10px] border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <h2 className="tab-flag text-sm font-semibold">Session</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMessages([])}
            disabled={messages.length === 0}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </Button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
              <p className="max-w-sm text-sm text-muted-foreground">
                Start with a question, or pick a prompt below.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {starters.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-lg border border-border bg-surface-raised/50 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m, i) => (
              <div
                key={i}
                className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
              >
                <div className="max-w-[85%]">
                  <p
                    className={cn(
                      "meta-label mb-1.5",
                      m.role === "user" ? "text-right" : "text-left",
                    )}
                  >
                    {m.role === "user" ? "You" : "Fast Minds"}
                  </p>
                  <div
                    className={cn(
                      "whitespace-pre-wrap rounded-[10px] px-4 py-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-primary/15 text-foreground"
                        : "border border-border bg-surface-raised/50 text-foreground",
                    )}
                  >
                    {m.content}
                  </div>
                </div>
              </div>
            ))
          )}
          {loading ? (
            <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              thinking…
            </div>
          ) : null}
          <div ref={endRef} />
        </div>

        <div className="border-t border-border p-4">
          <div className="flex items-end gap-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              rows={2}
              placeholder="Ask anything about your work…"
              className="min-h-[52px] resize-none bg-background/60 text-sm"
            />
            <Button
              onClick={() => void send(input)}
              disabled={loading || !input.trim()}
              size="icon"
              className="h-[52px] w-[52px] shrink-0"
              aria-label="Send message"
            >
              <SendHorizonal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Disclaimer />
    </AppShell>
  );
}
