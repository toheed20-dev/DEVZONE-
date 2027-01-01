// Static illustration of a Debug Arena task. It does not execute anything.
const lines = [
  { code: "function search(a: number[], x: number) {" },
  { code: "  let lo = 0, hi = a.length - 1;" },
  { code: "  while (lo < hi) {", kind: "bug" },
  { code: "  while (lo <= hi) {", kind: "fix" },
  { code: "    const mid = lo + ((hi - lo) >> 1);" },
  { code: "    if (a[mid] === x) return mid;" },
  { code: "    if (a[mid] < x) lo = mid + 1;" },
  { code: "    else hi = mid - 1;" },
  { code: "  }" },
  { code: "  return -1;" },
  { code: "}" },
];

export function BugPreview() {
  return (
    <figure className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
      <pre className="overflow-x-auto py-4 font-mono text-[13px] leading-7">
        {lines.map(({ code, kind }, i) => (
          <div
            key={i}
            className={`px-4 ${kind === "bug" ? "bg-bug/10 text-bug" : kind === "fix" ? "bg-fix/10 text-fix" : ""}`}
          >
            <span aria-hidden className="inline-block w-4">{kind === "bug" ? "-" : kind === "fix" ? "+" : ""}</span>
            {code}
          </div>
        ))}
      </pre>
      <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">
        Sample bug: with &lt; the loop never checks the last remaining element.
      </figcaption>
    </figure>
  );
}
