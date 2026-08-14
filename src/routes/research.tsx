import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import {
  AppShell,
  PageHeader,
  Panel,
  Field,
  OutputPanel,
  GenerateButton,
  Disclaimer,
} from "@/components/workspace";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAi } from "@/lib/use-ai";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — Fast Minds AI Productivity" },
      {
        name: "description",
        content:
          "Summarize topics or pasted articles into key findings, insights, risks, and recommended next steps.",
      },
      { property: "og:title", content: "AI Research Assistant — Fast Minds AI Productivity" },
      {
        property: "og:description",
        content: "Condense topics and articles into insights and recommendations you can act on.",
      },
    ],
  }),
  component: ResearchPage,
});

const SYSTEM = `You are a research analyst for busy professionals. Return plain text with:

OVERVIEW — 3-4 sentence orientation on the topic.
KEY FINDINGS — bullets, most decision-relevant first.
INSIGHTS — what this means in practice, not restated facts.
RISKS & UNKNOWNS — including where your knowledge may be incomplete or out of date.
RECOMMENDATIONS — concrete next steps.

When source text is provided, ground everything in that text and say so. Flag uncertainty explicitly rather than guessing. Never fabricate statistics, citations, or sources.`;

function ResearchPage() {
  const { generate, loading } = useAi();
  const [topic, setTopic] = useState("");
  const [source, setSource] = useState("");
  const [depth, setDepth] = useState("briefing");
  const [audience, setAudience] = useState("");
  const [output, setOutput] = useState("");

  const onGenerate = async () => {
    const prompt = [
      `Topic or question: ${topic}`,
      `Audience: ${audience || "general professional"}`,
      `Depth: ${depth}`,
      source ? `Source text to ground the answer in:\n${source}` : "No source text supplied.",
    ].join("\n\n");
    const res = await generate(SYSTEM, prompt);
    if (res) setOutput(res);
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Instrument 04"
        title="AI Research Assistant"
        description="Ask about a topic or paste an article. Fast Minds returns findings, practical insights, and recommended next steps — with its uncertainty flagged."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel label="Input" title="Research brief">
          <div className="space-y-5">
            <Field label="Topic or question">
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. how are mid-size firms adopting AI note-taking?"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Depth">
                <Select value={depth} onValueChange={setDepth}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quick scan">Quick scan</SelectItem>
                    <SelectItem value="briefing">Briefing</SelectItem>
                    <SelectItem value="deep dive">Deep dive</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Audience" hint="optional">
                <Input
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="e.g. exec team"
                />
              </Field>
            </div>
            <Field label="Article or source text" hint="optional">
              <Textarea
                rows={10}
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Paste an article, report extract, or notes to ground the summary."
              />
            </Field>
            <GenerateButton
              loading={loading}
              onClick={onGenerate}
              disabled={loading || !topic.trim()}
              className="w-full"
            >
              Run research
            </GenerateButton>
          </div>
        </Panel>

        <OutputPanel
          value={output}
          onChange={setOutput}
          label="Editable briefing"
          rows={22}
          placeholder="Findings, insights, and recommendations will appear here."
        />
      </div>

      <Disclaimer />
    </AppShell>
  );
}
