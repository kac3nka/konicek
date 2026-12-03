import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Horse } from "../data/horses";
import Avatar from "./Avatar";
import BackButton from "./BackButton";

const replies = [
  "Íhaha! 🐴",
  "Íííhahahá!",
  "Frrr… to zní skvěle.",
  "Máš mrkev? 🥕",
  "Íhaha, souhlasím všema čtyřma!",
  "*nadšeně hrabe kopytem*",
  "Pojďme na louku, tam se líp kecá.",
];

type Message = { from: "me" | "horse"; text: string };

/** Pretend chat where the horse answers with random neighs. */
export default function FakeChat({ horse, onBack }: { horse: Horse; onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([{ from: "horse", text: "Íhaha! Ahoj 👋" }]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  function send(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((m) => [...m, { from: "me", text: draft }]);
    setDraft("");
    const reply = replies[Math.floor(Math.random() * replies.length)];
    setTimeout(() => setMessages((m) => [...m, { from: "horse", text: reply }]), 800);
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-3">
      <BackButton onClick={onBack} />
      <h1 className="flex items-center gap-3 font-hand text-4xl font-bold">
        <Avatar horse={horse} size="size-14" /> {horse.name}
      </h1>
      <ul aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto rounded-2xl bg-white/60 p-3">
        {messages.map((m, i) => (
          <li
            key={i}
            className={`max-w-[80%] rounded-2xl border-2 border-horse-dark px-3 py-1.5 ${
              m.from === "me" ? "self-end bg-carrot text-white" : "self-start bg-hay"
            }`}
          >
            <span className="sr-only">{m.from === "me" ? "Ty:" : `${horse.name}:`} </span>
            {m.text}
          </li>
        ))}
        <li ref={endRef} aria-hidden />
      </ul>
      <form onSubmit={send} className="flex gap-2">
        <label htmlFor="chat-input" className="sr-only">
          Zpráva pro {horse.name}
        </label>
        <input
          id="chat-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Napiš něco hezkého…"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-full border-2 border-horse-dark bg-white px-4 py-2 focus-visible:outline-4 focus-visible:outline-carrot"
        />
        <button
          type="submit"
          className="rounded-full border-2 border-horse-dark bg-carrot px-4 font-bold text-white focus-visible:outline-4 focus-visible:outline-horse-dark"
        >
          Poslat
        </button>
      </form>
    </section>
  );
}
