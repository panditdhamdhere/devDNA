import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
        User not found
      </h1>
      <p className="mt-3 text-slate-300">
        That GitHub username doesn&apos;t exist or isn&apos;t publicly resolvable.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Try another username</Link>
      </Button>
    </div>
  );
}
