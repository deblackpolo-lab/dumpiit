import type { Outcome } from "@dumpiit/domain";
export function Feedback({ result }: { result: Outcome | null }) {
  return result ? (
    <p className="inline-note" role={result.ok ? "status" : "alert"}>
      {result.message}
    </p>
  ) : null;
}
