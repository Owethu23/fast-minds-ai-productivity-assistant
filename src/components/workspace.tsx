import { useState, type ReactNode } from "react";
import { Menu, Copy, Check, Loader2, Sparkles } from "lucide-react";

import { AppSidebar, SidebarBrand, SidebarNav } from "@/components/app-sidebar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-border bg-sidebar/70 px-4 py-3 md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open navigation">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[270px] border-sidebar-border bg-sidebar p-5">
              <div className="mt-4">
                <SidebarBrand />
              </div>
              <div className="mt-8">
                <SidebarNav onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
          <span className="font-display text-sm font-semibold">Fast Minds AI Productivity</span>
        </header>
        <main className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-10">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
        <footer
          className="border-t border-border px-5 py-5 md:px-10"
          style={{ color: "#8B8FA8" }}
        >
          <p className="mx-auto w-full max-w-5xl text-center text-xs">
            Built by Owethu · Fast Minds AI Productivity
          </p>
        </footer>
      </div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8">
      <p className="meta-label">{eyebrow}</p>
      <h1 className="tab-flag mt-3 text-2xl font-semibold md:text-3xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}

export function Panel({
  label,
  title,
  children,
  className,
  action,
}: {
  label?: string;
  title: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <section
      className={cn("rounded-[10px] border border-border bg-card p-5 md:p-6", className)}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          {label ? <p className="meta-label mb-2">{label}</p> : null}
          <h2 className="tab-flag text-base font-semibold">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label className="meta-label">{label}</label>
        {hint ? <span className="font-mono text-[10px] text-muted-foreground">{hint}</span> : null}
      </div>
      {children}
    </div>
  );
}

export function GenerateButton({
  loading,
  children = "Generate",
  ...props
}: React.ComponentProps<typeof Button> & { loading?: boolean }) {
  return (
    <Button disabled={loading} {...props}>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="h-4 w-4" />
      )}
      {children}
    </Button>
  );
}

export function OutputPanel({
  value,
  onChange,
  placeholder,
  rows = 16,
  label = "Editable output",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Panel
      label="Output"
      title={label}
      action={
        <Button variant="outline" size="sm" onClick={copy} disabled={!value}>
          {copied ? (
            <Check className="h-3.5 w-3.5 text-success" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      }
    >
      <Textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[280px] resize-y bg-background/60 text-sm leading-relaxed"
      />
      <p className="mt-3 font-mono text-[11px] text-muted-foreground">
        AI-generated · fully editable · verify before use
      </p>
    </Panel>
  );
}

export function Disclaimer() {
  return (
    <p className="mt-10 rounded-[10px] border border-border bg-surface-raised/40 p-4 text-xs leading-relaxed text-muted-foreground">
      <span className="meta-label mr-2">Responsible AI</span>
      Fast Minds generates drafts, not decisions. Review every output for accuracy, bias, and
      confidentiality before acting on it. Do not enter personal, regulated, or sensitive company
      data.
    </p>
  );
}
