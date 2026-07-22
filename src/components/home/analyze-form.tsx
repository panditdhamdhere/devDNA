"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Dna, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { safeUsername } from "@/lib/utils";

export function AnalyzeForm({
  initialUsername = "",
  compact = false,
}: {
  initialUsername?: string;
  compact?: boolean;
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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className={
        compact
          ? "flex w-full flex-col gap-3 sm:flex-row"
          : "mx-auto flex w-full max-w-xl flex-col gap-3"
      }
    >
      <label className="sr-only" htmlFor="github-username">
        GitHub username
      </label>
      <div className="relative flex-1">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          @
        </span>
        <Input
          id="github-username"
          name="username"
          autoComplete="username"
          placeholder="Enter GitHub Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="pl-9"
          disabled={pending}
        />
      </div>
      <Button type="submit" size="lg" disabled={pending} className="sm:min-w-44">
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing…
          </>
        ) : (
          <>
            <Dna className="h-4 w-4" />
            Analyze DNA
            <Sparkles className="h-4 w-4" />
          </>
        )}
      </Button>
      {error ? (
        <p className="text-sm text-rose-300 sm:col-span-2" role="alert">
          {error}
        </p>
      ) : null}
    </motion.form>
  );
}
