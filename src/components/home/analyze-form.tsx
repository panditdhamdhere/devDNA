"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { safeUsername } from "@/lib/utils";

export function AnalyzeForm({
  initialUsername = "",
  compact = false,
}: {
  initialUsername?: string;
  compact?: boolean;
  nested?: boolean;
}) {
  const router = useRouter();
  const [username, setUsername] = useState(initialUsername);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = safeUsername(username);
    if (!cleaned) {
      setError("Enter a GitHub username.");
      return;
    }
    setError(null);
    setPending(true);
    router.push(`/dna/${encodeURIComponent(cleaned)}`);
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
      className={
        compact
          ? "flex w-full flex-col gap-3 sm:flex-row"
          : "flex w-full flex-col gap-3 sm:flex-row"
      }
    >
      <label className="sr-only" htmlFor="github-username">
        GitHub username
      </label>
      <div className="relative flex-1">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-[var(--muted)]">
          @
        </span>
        <Input
          id="github-username"
          name="username"
          autoComplete="username"
          placeholder="github username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="pl-9"
          disabled={pending}
        />
      </div>
      <Button type="submit" size="lg" disabled={pending} className="sm:min-w-40">
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sequencing…
          </>
        ) : (
          <>
            Analyze DNA
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
      {error ? (
        <p className="text-sm text-rose-400 sm:basis-full" role="alert">
          {error}
        </p>
      ) : null}
    </motion.form>
  );
}
