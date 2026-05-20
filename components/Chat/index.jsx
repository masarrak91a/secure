"use client";

import { useState } from "react";
import { decryptMessage, encryptMessage } from "../../lib/crypto";
import MessageList from "./MessageList";
import Input from "./Input";
import EncryptionBadge from "./EncryptionBadge";
import InfoPanel from "./InfoPanel";

const THEMES = {
  "Cyber Purple": {
    primary: "#a855f7",
    secondary: "#22d3ee",
    glow: "rgba(168, 85, 247, 0.36)",
    soft: "rgba(168, 85, 247, 0.12)",
  },
  "Neon Blue": {
    primary: "#38bdf8",
    secondary: "#818cf8",
    glow: "rgba(56, 189, 248, 0.36)",
    soft: "rgba(56, 189, 248, 0.12)",
  },
  "Matrix Green": {
    primary: "#22c55e",
    secondary: "#86efac",
    glow: "rgba(34, 197, 94, 0.34)",
    soft: "rgba(34, 197, 94, 0.12)",
  },
  "Solar Orange": {
    primary: "#fb923c",
    secondary: "#facc15",
    glow: "rgba(251, 146, 60, 0.34)",
    soft: "rgba(251, 146, 60, 0.12)",
  },
};

export default function Chat() {
  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [channelEstablished, setChannelEstablished] = useState(false);
  const [themeName, setThemeName] = useState("Cyber Purple");
  const [messageInput, setMessageInput] = useState("");
  const [encryptedMessages, setEncryptedMessages] = useState([]);
  const [decryptedMessages, setDecryptedMessages] = useState([]);
  const [showCiphertext, setShowCiphertext] = useState(true);
  const [encryptionStatus, setEncryptionStatus] = useState("3DES-CBC READY");
  const [cryptoError, setCryptoError] = useState("");
  const theme = THEMES[themeName];
  const themeStyle = {
    "--accent-primary": theme.primary,
    "--accent-secondary": theme.secondary,
    "--accent-glow": theme.glow,
    "--accent-soft": theme.soft,
  };

  function handleEstablishChannel(event) {
    event.preventDefault();

    if (!senderName.trim() || !recipientName.trim()) {
      setCryptoError("Enter both sender and recipient names.");
      return;
    }

    setCryptoError("");
    setEncryptionStatus("SECURE CHANNEL ESTABLISHED");
    setChannelEstablished(true);
  }

  function handleSendMessage(event) {
    event.preventDefault();

    const plaintext = messageInput.trim();

    if (!plaintext) {
      return;
    }

    try {
      setCryptoError("");
      setEncryptionStatus("ENCRYPTING");

      const encryptedPayload = encryptMessage(plaintext);
      const id = crypto.randomUUID();
      const timestamp = new Date().toISOString();

      const encryptedMessage = {
        id,
        sender: senderName.trim(),
        recipient: recipientName.trim(),
        ciphertext: encryptedPayload.ciphertext,
        hexCiphertext: encryptedPayload.hexCiphertext,
        iv: encryptedPayload.iv,
        timestamp,
      };

      setEncryptedMessages((messages) => [...messages, encryptedMessage]);
      setMessageInput("");

      setEncryptionStatus("DECRYPTING FOR RECIPIENT");

      const decryptedPlaintext = decryptMessage(encryptedPayload);

      setDecryptedMessages((messages) => [
        ...messages,
        {
          ...encryptedMessage,
          originalPlaintext: plaintext,
          plaintext: decryptedPlaintext,
        },
      ]);

      setEncryptionStatus("3DES-CBC ACTIVE");
    } catch (error) {
      setCryptoError(error.message || "Message encryption failed");
      setEncryptionStatus("ENCRYPTION ERROR");
    }
  }

  function handleSwitchUser() {
    setSenderName(recipientName);
    setRecipientName(senderName);
    setMessageInput("");
  }

  if (!channelEstablished) {
    return (
      <main
        className="min-h-screen bg-[#070814] px-4 py-8 text-slate-100 sm:px-6 lg:px-8"
        style={themeStyle}
      >
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-6 lg:grid-cols-[1fr_480px]">
          <section
            className="rounded-3xl border bg-slate-950/80 p-6 shadow-[0_0_64px_var(--accent-glow)] backdrop-blur sm:p-8"
            style={{ borderColor: "var(--accent-primary)" }}
          >
            <EncryptionBadge status="ACTIVE" algorithm="3DES-CBC" />

            <div className="mt-8 space-y-4">
              <p
                className="text-xs font-semibold uppercase tracking-[0.32em]"
                style={{ color: "var(--accent-secondary)" }}
              >
                Secure Communication Lab
              </p>
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">
                3DES Encrypted Chat
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300">
                A one-to-one secure messaging simulation that converts sender
                plaintext into 3DES-CBC ciphertext, then restores readable
                plaintext for the intended recipient.
              </p>
            </div>

            <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-300">
                Key Features
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li>Plaintext capture before encryption</li>
                <li>3DES-CBC ciphertext generation and display</li>
                <li>Recipient-side decrypted plaintext rendering</li>
                <li>Theme-only UI presets for the demo environment</li>
              </ul>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-[0_0_48px_var(--accent-glow)] sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-white">
                Establish Secure Channel
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Enter both parties to open the encrypted chat workspace.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleEstablishChannel}>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">
                  Sender Name
                </span>
                <input
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:shadow-[0_0_28px_var(--accent-glow)]"
                  style={{ "--tw-ring-color": "var(--accent-primary)" }}
                  type="text"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                  placeholder="Alice"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">
                  Receiver Name
                </span>
                <input
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:shadow-[0_0_28px_var(--accent-glow)]"
                  type="text"
                  value={recipientName}
                  onChange={(event) => setRecipientName(event.target.value)}
                  placeholder="Bob"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">
                  Theme Option
                </span>
                <select
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:shadow-[0_0_28px_var(--accent-glow)]"
                  value={themeName}
                  onChange={(event) => setThemeName(event.target.value)}
                >
                  {Object.keys(THEMES).map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>

              {cryptoError ? (
                <p
                  className="rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                  role="alert"
                >
                  {cryptoError}
                </p>
              ) : null}

              <button
                className="w-full rounded-2xl border px-5 py-3 font-semibold text-slate-950 shadow-[0_0_32px_var(--accent-glow)] transition hover:brightness-110"
                style={{
                  backgroundColor: "var(--accent-secondary)",
                  borderColor: "var(--accent-primary)",
                }}
                type="submit"
              >
                Establish Secure Channel
              </button>
            </form>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen bg-[#070814] px-4 py-6 text-slate-100 sm:px-6 lg:px-8"
      style={themeStyle}
    >
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4 shadow-[0_0_55px_var(--accent-soft)] backdrop-blur sm:p-6">
          <header className="mb-6 flex flex-col gap-4 border-b border-slate-800 pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.3em]"
                style={{ color: "var(--accent-secondary)" }}
              >
                Secure Channel Active
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-white">
                {senderName} <span className="text-slate-500">→</span>{" "}
                {recipientName}
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Current user:{" "}
                <span style={{ color: "var(--accent-secondary)" }}>
                  {senderName}
                </span>
              </p>
            </div>

            <EncryptionBadge status={encryptionStatus} algorithm="3DES-CBC" />
          </header>

          {cryptoError ? (
            <p
              className="mb-4 rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
              role="alert"
            >
              {cryptoError}
            </p>
          ) : null}

          <div className="mb-5 grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 md:grid-cols-[1fr_auto_auto] md:items-center">
            <div>
              <p className="text-sm font-medium text-white">
                Ciphertext visibility
              </p>
              <p className="text-xs text-slate-400">
                Toggle encrypted payload blocks in each message card.
              </p>
            </div>

            <label className="inline-flex items-center gap-3 text-sm font-medium text-cyan-200">
              <input
                className="h-4 w-4 accent-cyan-300"
                type="checkbox"
                checked={showCiphertext}
                onChange={(event) => setShowCiphertext(event.target.checked)}
              />
              Show ciphertext
            </label>

            <button
              className="rounded-2xl border border-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
              type="button"
              onClick={handleSwitchUser}
            >
              Switch User
            </button>
          </div>

          <div className="mb-5 rounded-2xl border border-slate-800 bg-slate-900/55 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Theme Options
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {Object.keys(THEMES).map((name) => (
                <button
                  className="rounded-2xl border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-[var(--accent-secondary)]"
                  key={name}
                  onClick={() => setThemeName(name)}
                  style={
                    name === themeName
                      ? {
                          borderColor: "var(--accent-secondary)",
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent-secondary)",
                        }
                      : undefined
                  }
                  type="button"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <MessageList
            encryptedMessages={encryptedMessages}
            decryptedMessages={decryptedMessages}
            showCiphertext={showCiphertext}
          />

          <Input
            value={messageInput}
            onChange={setMessageInput}
            onSendMessage={handleSendMessage}
            currentUser={senderName}
          />
        </section>

        <InfoPanel
          algorithm="3DES-CBC"
          senderName={senderName}
          recipientName={recipientName}
          messageCount={encryptedMessages.length}
        />
      </div>
    </main>
  );
}
