"use client";

import { useState } from "react";

export default function InfoPanel({
  algorithm = "3DES-CBC",
  senderName = "Sender",
  recipientName = "Recipient",
  messageCount = 0,
}) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <aside className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-[0_0_45px_var(--accent-soft)] backdrop-blur">
      <p
        className="text-xs font-semibold uppercase tracking-[0.28em]"
        style={{ color: "var(--accent-primary)" }}
      >
        Channel Telemetry
      </p>

      <div className="mt-5 space-y-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Sender
          </p>
          <p
            className="mt-1 font-semibold"
            style={{ color: "var(--accent-secondary)" }}
          >
            {senderName}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Recipient
          </p>
          <p
            className="mt-1 font-semibold"
            style={{ color: "var(--accent-primary)" }}
          >
            {recipientName}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Algorithm
          </p>
          <p className="mt-1 font-semibold text-white">{algorithm}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Encrypted Messages
          </p>
          <p
            className="mt-1 text-3xl font-semibold"
            style={{ color: "var(--accent-secondary)" }}
          >
            {messageCount}
          </p>
        </div>
      </div>

      <button
        className="mt-5 w-full rounded-2xl border border-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
        type="button"
        onClick={() => setDetailsOpen((isOpen) => !isOpen)}
      >
        {detailsOpen ? "Hide Encryption Details" : "View Encryption Details"}
      </button>

      {detailsOpen ? (
        <section className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm leading-6 text-slate-300">
          <h2 className="font-semibold text-white">Encryption Information</h2>
          <dl className="mt-3 space-y-2">
            <div>
              <dt className="text-slate-500">Algorithm</dt>
              <dd>3DES</dd>
            </div>
            <div>
              <dt className="text-slate-500">Mode</dt>
              <dd>CBC</dd>
            </div>
            <div>
              <dt className="text-slate-500">IV usage</dt>
              <dd>A fresh initialization vector is generated per message.</dd>
            </div>
            <div>
              <dt className="text-slate-500">Padding</dt>
              <dd>PKCS7 padding aligns plaintext with cipher block size.</dd>
            </div>
            <div>
              <dt className="text-slate-500">Ciphertext visibility</dt>
              <dd>The UI can reveal encrypted payloads for demonstration.</dd>
            </div>
            <div>
              <dt className="text-slate-500">AI techniques used</dt>
              <dd>
                Few-shot UI prompting guided the setup screen, dashboard,
                message-card layout, and theme options.
              </dd>
            </div>
          </dl>
        </section>
      ) : null}
    </aside>
  );
}
