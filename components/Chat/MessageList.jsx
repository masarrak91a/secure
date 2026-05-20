import Message from "./Message";

export default function MessageList({
  encryptedMessages,
  decryptedMessages,
  showCiphertext,
}) {
  if (decryptedMessages.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/50 p-8 text-center text-slate-400 shadow-[0_0_28px_var(--accent-soft)]">
        No secure messages transmitted yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {decryptedMessages.map((message) => {
        const encryptedMessage = encryptedMessages.find(
          (item) => item.id === message.id
        );

        return (
          <Message
            key={message.id}
            message={message}
            ciphertext={encryptedMessage?.ciphertext || message.ciphertext}
            hexCiphertext={
              encryptedMessage?.hexCiphertext || message.hexCiphertext
            }
            showCiphertext={showCiphertext}
          />
        );
      })}
    </div>
  );
}
