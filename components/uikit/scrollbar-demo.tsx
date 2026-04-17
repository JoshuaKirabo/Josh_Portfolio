export function ScrollbarDemo() {
  return (
    <div className="h-52 overflow-y-auto rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5 text-sm text-[var(--jkd-text)]">
      {Array.from({ length: 20 }).map((_, i) => (
        <p key={i} className="mb-2 leading-relaxed">
          <span className="text-[var(--jkd-heading)]">
            {String(i + 1).padStart(2, "0")}.
          </span>{" "}
          The scroll track and thumb are themed via custom scrollbar styles in
          globals.css. Try scrolling this block to see the accent-coloured thumb in
          action.
        </p>
      ))}
    </div>
  );
}
