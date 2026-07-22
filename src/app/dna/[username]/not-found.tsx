import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col px-4 py-24 sm:px-6">
      <p className="section-label mb-3">404</p>
      <h1 className="display text-3xl font-semibold text-[var(--fg)]">
        User not found
      </h1>
      <p className="mt-3 text-[var(--muted)]">
        That GitHub username doesn&apos;t exist or isn&apos;t publicly resolvable.
      </p>
      <Button asChild className="mt-8 w-fit">
        <Link href="/">Try another username</Link>
      </Button>
    </div>
  );
}
