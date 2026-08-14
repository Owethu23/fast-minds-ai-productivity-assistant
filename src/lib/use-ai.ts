import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { runAi } from "@/lib/ai.functions";

export function useAi() {
  const call = useServerFn(runAi);
  const [loading, setLoading] = useState(false);

  const generate = async (system: string, prompt: string): Promise<string | null> => {
    setLoading(true);
    try {
      const res = await call({ data: { system, messages: [{ role: "user", content: prompt }] } });
      return res.text;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const converse = async (
    system: string,
    messages: { role: "user" | "assistant"; content: string }[],
  ): Promise<string | null> => {
    setLoading(true);
    try {
      const res = await call({ data: { system, messages } });
      return res.text;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { generate, converse, loading };
}
