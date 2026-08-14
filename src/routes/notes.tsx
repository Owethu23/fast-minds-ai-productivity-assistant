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
import { useAi } from "@/lib/use-ai";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — Fast Minds AI Productivity" },
      {
        name: "description",
        content:
          "Turn long meeting notes into a summary with decisions, action items, owners, and deadlines.",
      },
      { property: "og:title", content: "Meeting Notes Summarizer — Fast Minds AI Productivity" },
      {
        property: "og:description",
        content: "Extract decisions, action items, and deadlines from raw meeting notes.",
      },
    ],
  }),
  component: NotesPage,
});

const SYSTEM = `You are a meeting analyst. Given raw meeting notes or a transcript, return plain text in exactly these sections:

SUMMARY
- 3 to 5 bullets capturing what the meeting was about.

DECISIONS
- Each decision made, one per line.

ACTION ITEMS
- Format: [Owner] — action — due date (write "no date given" when absent).

DEADLINES
- Dates mentioned and what they relate to.

OPEN QUESTIONS
- Anything unresolved.

Never invent owners, dates, or decisions. If a section has no content, write "None identified".`;

function NotesPage() {
  const { generate, loading } = useAi();
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");

  const onGenerate = async () => {
    const res = await generate(
      SYSTEM,
      `Meeting: ${title || "untitled"}\n\nRaw notes:\n${notes}`,
    );
    if (res) setOutput(res);
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Instrument 02"
        title="Meeting Notes Summarizer"
        description="Paste raw notes or a transcript. Fast Minds returns a structured summary with the decisions, action items, owners, and deadlines pulled out."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel label="Input" title="Raw notes">
          <div className="space-y-5">
            <Field label="Meeting title" hint="optional">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Q3 planning sync"
              />
            </Field>
            <Field label="Notes or transcript" hint={`${notes.length} chars`}>
              <Textarea
                rows={16}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Paste everything — messy notes are fine."
                className="min-h-[320px]"
              />
            </Field>
            <GenerateButton
              loading={loading}
              onClick={onGenerate}
              disabled={loading || notes.trim().length < 20}
              className="w-full"
            >
              Summarize notes
            </GenerateButton>
          </div>
        </Panel>

        <OutputPanel
          value={output}
          onChange={setOutput}
          label="Editable summary"
          rows={22}
          placeholder="Summary, decisions, action items and deadlines will appear here."
        />
      </div>

      <Disclaimer />
    </AppShell>
  );
}
