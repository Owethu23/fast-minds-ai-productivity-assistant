import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { AppShell, PageHeader, Panel, Disclaimer } from "@/components/workspace";
import { navItems } from "@/components/app-sidebar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fast Minds AI Productivity — Workday Command Deck" },
      {
        name: "description",
        content:
          "Automate workplace tasks with AI: draft emails, summarize meeting notes, plan tasks, research topics, and chat with a workplace assistant.",
      },
      { property: "og:title", content: "Fast Minds AI Productivity — Workday Command Deck" },
      {
        property: "og:description",
        content:
          "Five AI tools for professionals: email drafting, meeting summaries, task planning, research, and chat.",
      },
    ],
  }),
  component: Overview,
});

const tools = navItems.filter((i) => i.url !== "/");

const blurbs: Record<string, string> = {
  "/email": "Professional drafts in formal, friendly, or persuasive tones.",
  "/notes": "Turn long notes into decisions, action items, and deadlines.",
  "/planner": "Daily and weekly schedules with clear prioritisation.",
  "/research": "Condense topics and articles into insights you can act on.",
  "/chat": "An always-on assistant for the small asks across your day.",
};

function Overview() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Command deck"
        title="Your workday, instrumented"
        description="Five focused AI instruments for professional work. Pick a tool, feed it context, and edit the output until it sounds like you."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.url}
            to={tool.url}
            className="group rounded-[10px] border border-border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
                <tool.icon className="h-4 w-4" />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">{tool.code}</span>
            </div>
            <h2 className="tab-flag mt-5 text-base font-semibold">{tool.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {blurbs[tool.url]}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-primary">
              Open <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-6">
        <Panel label="How it works" title="A consistent loop for every tool">
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Give context", "Structured inputs shape a precise prompt behind the scenes."],
              ["02", "Generate", "The assistant returns a formatted, work-ready draft."],
              ["03", "Edit & ship", "Every output is editable and copyable before it leaves here."],
            ].map(([n, t, d]) => (
              <li key={n}>
                <p className="font-mono text-[11px] text-primary">{n}</p>
                <p className="mt-2 text-sm font-medium">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      <Disclaimer />
    </AppShell>
  );
}
