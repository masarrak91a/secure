export default function Input({
  value,
  onChange,
  onSendMessage,
  currentUser = "Sender",
}) {
  return (
    <form
      className="mt-5 rounded-3xl border border-slate-800 bg-slate-900/80 p-3 shadow-[0_0_35px_var(--accent-soft)]"
      onSubmit={onSendMessage}
    >
      <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
        Composing as{" "}
        <span style={{ color: "var(--accent-secondary)" }}>{currentUser}</span>
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          className="min-h-12 flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[var(--accent-secondary)] focus:shadow-[0_0_22px_var(--accent-glow)]"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Type plaintext to encrypt"
        />
        <button
          className="rounded-2xl border px-6 py-3 font-semibold text-slate-950 shadow-[0_0_28px_var(--accent-glow)] transition hover:brightness-110"
          style={{
            backgroundColor: "var(--accent-secondary)",
            borderColor: "var(--accent-primary)",
          }}
          type="submit"
        >
          Encrypt & Send
        </button>
      </div>
    </form>
  );
}
