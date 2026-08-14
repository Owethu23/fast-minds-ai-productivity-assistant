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

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "AI Task Planner — Fast Minds AI Productivity" },
      {
        name: "description",
        content:
          "Generate prioritised daily or weekly schedules from your task list, working hours, and fixed commitments.",
      },
      { property: "og:title", content: "AI Task Planner — Fast Minds AI Productivity" },
      {
        property: "og:description",
        content: "Prioritised daily and weekly schedules built from your real workload.",
      },
    ],
  }),
  component: PlannerPage,
});

const SYSTEM = `You are a productivity planner. Build a realistic, time-blocked schedule from the user's tasks.

Return plain text with:
PRIORITY ORDER — tasks ranked, each with a one-line reason (urgency vs impact).
SCHEDULE — time blocks with start–end times, respecting working hours and fixed commitments. Include short breaks and buffer time.
DEFERRED — anything that does not realistically fit, with a suggested slot.
FOCUS NOTE — one sentence on the single most important outcome.

Do not overload the day. Be specific with times.`;

function PlannerPage() {
  const { generate, loading } = useAi();
  const [horizon, setHorizon] = useState("daily");
  const [hours, setHours] = useState("09:00–17:00");
  const [fixed, setFixed] = useState("");
  const [tasks, setTasks] = useState("");
  const [output, setOutput] = useState("");

  const onGenerate = async () => {
    const prompt = [
      `Planning horizon: ${horizon}`,
      `Working hours: ${hours}`,
      `Fixed commitments:\n${fixed || "none"}`,
      `Tasks (with any known deadlines/effort):\n${tasks}`,
    ].join("\n\n");
    const res = await generate(SYSTEM, prompt);
    if (res) setOutput(res);
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Instrument 03"
        title="AI Task Planner"
        description="Drop in your task list and constraints. Fast Minds ranks the work by urgency and impact, then lays it out as realistic time blocks."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel label="Input" title="Workload">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Horizon">
                <Select value={horizon} onValueChange={setHorizon}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily plan</SelectItem>
                    <SelectItem value="weekly">Weekly plan</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Working hours">
                <Input value={hours} onChange={(e) => setHours(e.target.value)} />
              </Field>
            </div>
            <Field label="Fixed commitments" hint="optional">
              <Textarea
                rows={4}
                value={fixed}
                onChange={(e) => setFixed(e.target.value)}
                placeholder={"e.g. 10:00 standup (15 min)\n14:00 client call (1 hr)"}
              />
            </Field>
            <Field label="Tasks">
              <Textarea
                rows={9}
                value={tasks}
                onChange={(e) => setTasks(e.target.value)}
                placeholder={"One task per line\ne.g. finish budget deck — due Thursday — ~3 hrs"}
              />
            </Field>
            <GenerateButton
              loading={loading}
              onClick={onGenerate}
              disabled={loading || tasks.trim().length < 5}
              className="w-full"
            >
              Build schedule
            </GenerateButton>
          </div>
        </Panel>

        <OutputPanel
          value={output}
          onChange={setOutput}
          label="Editable schedule"
          rows={22}
          placeholder="Your prioritised plan will appear here."
        />
      </div>

      <Disclaimer />
    </AppShell>
  );
}
