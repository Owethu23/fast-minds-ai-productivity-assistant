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

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — Fast Minds AI Productivity" },
      {
        name: "description",
        content:
          "Generate professional emails in formal, friendly, or persuasive tones, then edit the draft before sending.",
      },
      { property: "og:title", content: "Smart Email Generator — Fast Minds AI Productivity" },
      {
        property: "og:description",
        content: "AI-drafted professional emails with adjustable tone and length.",
      },
    ],
  }),
  component: EmailPage,
});

const SYSTEM =
  "You are an executive communications assistant. You write clear, professional workplace emails. Always return a subject line prefixed with 'Subject:' followed by the email body. If the recipient field contains a name, use that name in the greeting and never use a bracketed placeholder for the recipient. If the recipient is 'unspecified', the field is empty; use a bracketed placeholder for the greeting recipient. Never invent other facts, names, dates, or commitments that were not provided; use [bracketed placeholders] instead. Keep formatting plain text.";

function EmailPage() {
  const { generate, loading } = useAi();
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");
  const [points, setPoints] = useState("");
  const [tone, setTone] = useState("formal");
  const [length, setLength] = useState("concise");
  const [output, setOutput] = useState("");

  const onGenerate = async () => {
    const prompt = [
      `Recipient: ${recipient || "unspecified"}`,
      `Purpose: ${purpose}`,
      `Key points to cover:\n${points || "none provided"}`,
      `Tone: ${tone}`,
      `Length: ${length}`,
      "Write the email accordingly.",
    ].join("\n\n");
    const res = await generate(SYSTEM, prompt);
    if (res) setOutput(res);
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Instrument 01"
        title="Smart Email Generator"
        description="Describe the message you need to send. Fast Minds drafts a professional email in the tone you choose — then you edit it until it sounds like you."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel label="Input" title="Message brief">
          <div className="space-y-5">
            <Field label="Recipient" hint="optional">
              <Input
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="e.g. Head of Operations, external client"
              />
            </Field>
            <Field label="Purpose">
              <Input
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="e.g. request a deadline extension on the Q3 report"
              />
            </Field>
            <Field label="Key points">
              <Textarea
                rows={6}
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                placeholder={"One point per line\ne.g. vendor data arrived late\nnew date: 14 Sept"}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Tone">
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="formal">Formal</SelectItem>
                    <SelectItem value="friendly">Friendly</SelectItem>
                    <SelectItem value="persuasive">Persuasive</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Length">
                <Select value={length} onValueChange={setLength}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="concise">Concise</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <GenerateButton
              loading={loading}
              onClick={onGenerate}
              disabled={loading || !purpose.trim()}
              className="w-full"
            >
              Draft email
            </GenerateButton>
          </div>
        </Panel>

        <OutputPanel
          value={output}
          onChange={setOutput}
          label="Editable draft"
          placeholder="Your generated email will appear here."
        />
      </div>

      <Disclaimer />
    </AppShell>
  );
}
