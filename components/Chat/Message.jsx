export default function Message({
  message,
  ciphertext,
  hexCiphertext,
  showCiphertext,
}) {
  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_0_36px_var(--accent-soft)] sm:p-5">
      <div className="mb-4 flex flex-col gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-300">
          <strong style={{ color: "var(--accent-secondary)" }}>
            {message.sender}
          </strong>
          <span className="mx-2 text-slate-600">to</span>
          <strong style={{ color: "var(--accent-primary)" }}>
            {message.recipient}
          </strong>
        </p>
        <time className="text-xs text-slate-500">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>

      <section className="rounded-2xl border border-slate-700 bg-slate-950/70 p-4">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Original Plaintext
        </h2>
        <p className="text-base text-white">{message.originalPlaintext}</p>
      </section>

      {showCiphertext ? (
        <section className="mt-3 rounded-2xl border bg-[#050816] p-4 shadow-[inset_0_0_28px_var(--accent-soft),0_0_24px_var(--accent-soft)]">
          <h2
            className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-secondary)" }}
          >
            Encrypted Ciphertext (3DES-CBC)
          </h2>
          <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-black/40 p-3 font-mono text-xs leading-relaxed text-slate-100">
            <code>{ciphertext}</code>
          </pre>

          {hexCiphertext ? (
            <div className="mt-3">
              <h2
                className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--accent-secondary)" }}
              >
                Hex Ciphertext
              </h2>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-black/40 p-3 font-mono text-xs leading-relaxed text-slate-100">
                <code>{hexCiphertext}</code>
              </pre>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="mt-3 rounded-2xl border border-emerald-300/30 bg-emerald-400/10 p-4 shadow-[0_0_24px_rgba(52,211,153,0.12)]">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
          Recipient Decrypted Plaintext
        </h2>
        <p className="text-base font-medium text-emerald-50">
          {message.plaintext}
        </p>
      </section>
    </article>
  );
}
