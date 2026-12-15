import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="not-found-page container-shell">
      <p className="eyebrow">
        <span className="eyebrow-dot" /> Page not found
      </p>
      <h1>
        Looks like
        <br />
        <span>we missed a turn.</span>
      </h1>
      <p>The page may have moved or the link may be out of date.</p>
      <div className="not-found-actions">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft size={16} /> Back home
          </Link>
        </Button>
        <Button asChild>
          <Link href="/contact">
            Talk to us <ArrowUpRight size={16} />
          </Link>
        </Button>
      </div>
    </main>
  );
}
