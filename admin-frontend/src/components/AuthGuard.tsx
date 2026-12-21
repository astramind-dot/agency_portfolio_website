"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Loader2Icon } from "@/components/icons";
import { isAuthed } from "@/lib/auth";

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  // Defer rendering protected dashboard children until sessionStorage auth state is verified on the client to prevent hydration mismatches.
  useEffect(() => {
    if (!isAuthed()) {
      router.replace("/login");
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <Loader2Icon className="h-5 w-5 text-primary" />
          <span>Loading workspace…</span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
