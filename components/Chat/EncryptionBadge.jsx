export default function EncryptionBadge({ status, algorithm }) {
  return (
    <div
      className="inline-flex w-fit items-center gap-3 rounded-full border bg-slate-900/80 px-4 py-2 text-sm font-semibold shadow-[0_0_26px_var(--accent-glow)]"
      style={{
        borderColor: "var(--accent-primary)",
        color: "var(--accent-secondary)",
      }}
    >
      <span
        className="h-2.5 w-2.5 rounded-full shadow-[0_0_14px_var(--accent-glow)]"
        style={{ backgroundColor: "var(--accent-secondary)" }}
      />
      <span>{algorithm}</span>
      <span className="text-slate-500">/</span>
      <span className="text-slate-200">{status}</span>
    </div>
  );
}
