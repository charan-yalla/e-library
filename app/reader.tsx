import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Download, MessagesSquare, X, Minus, Send } from "lucide-react";
import { Material, materials } from "./data";
async function download(m: Material) {
  const { PDFDocument, rgb } = await import("pdf-lib");
  const pdf = await PDFDocument.create(),
    page = pdf.addPage();
  page.drawText(
    "E-Library  /  " + m.code + "  /  " + m.reg + "  /  Semester " + m.semester,
    { x: 45, y: 780, size: 13, color: rgb(0.7, 0.25, 0.1) },
  );
  page.drawText(m.subject, { x: 45, y: 725, size: 22 });
  page.drawText([m.title, ...m.lines].join("\n\n"), {
    x: 45,
    y: 675,
    maxWidth: 500,
    size: 14,
    lineHeight: 22,
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([new Uint8Array(await pdf.save())], { type: "application/pdf" }),
  );
  a.download = m.id + ".pdf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export default function Reader({
  material: m,
  full,
}: {
  material: Material;
  full: boolean;
}) {
  const [zoom, size] = useState(100);
  return (
    <section className="page">
      <Link href={"/?view=browse&branch=" + m.branch}>← Browse {m.branch}</Link>
      <h2 className="mt-6">{m.subject}</h2>
      <small>
        {m.code} · Semester {m.semester} · {m.reg} · {m.type} · PDF · 1 page
      </small>
      <div className="actions my-6">
        <Link className="btn" href={"/?id=" + m.id + (full ? "" : "&read=1")}>
          {full ? "Show details" : "Open reader"}
        </Link>
        <button className="primary" onClick={() => download(m)}>
          <Download />
          Download PDF
        </button>
        {full && (
          <select
            aria-label="Text size"
            value={zoom}
            onChange={(e) => size(Number(e.target.value))}
          >
            {[90, 100, 125, 150].map((n) => (
              <option value={n} key={n}>
                {n}%
              </option>
            ))}
          </select>
        )}
      </div>
      <motion.article
        layout
        style={{ fontSize: zoom + "%", maxWidth: full ? 960 : 750 }}
      >
        <small>
          E-Library / {m.code} / {m.reg} / Semester {m.semester}
        </small>
        <h3>{m.subject}</h3>
        <b>{m.title}</b>
        {m.lines.map((s) => (
          <p key={s}>{s}</p>
        ))}
      </motion.article>
      {!full && (
        <>
          <h2 className="mt-12">Related resources</h2>
          {materials
            .filter(
              (x) =>
                x.subject === m.subject &&
                x.branch === m.branch &&
                x.reg === m.reg &&
                x !== m,
            )
            .map((x) => (
              <Link key={x.id} className="row" href={"/?id=" + x.id}>
                {x.title} ↗
              </Link>
            ))}
        </>
      )}
      <Chat m={m} />
    </section>
  );
}
function Chat({ m }: { m: Material }) {
  const [open, set] = useState(false),
    [messages, update] = useState<string[]>([]),
    [q, input] = useState("");
  const busy = messages.length % 2 === 1,
    box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.scrollTo(0, box.current.scrollHeight);
    if (!busy) return;
    const timer = setTimeout(
      () =>
        update((prev) => [
          ...prev,
          /quiz|practice/i.test(prev.at(-1)!) ? m.lines[2] : m.summary,
        ]),
      850,
    );
    return () => clearTimeout(timer);
  }, [messages, busy, m, open]);
  function ask(s: string) {
    if (s.trim() && !busy) {
      update([...messages, s]);
      input("");
    }
  }
  return (
    <aside>
      {!open && (
        <button className="primary" onClick={() => set(true)}>
          <MessagesSquare />
          Ask assistant
        </button>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <div className="flex gap-3">
              <b className="grow">Study assistant · Demo</b>
              <button aria-label="Minimize" onClick={() => set(false)}>
                <Minus />
              </button>
              <button
                aria-label="Close and clear"
                onClick={() => {
                  set(false);
                  update([]);
                  input("");
                }}
              >
                <X />
              </button>
            </div>
            <small>
              {m.subject} · {m.title}
            </small>
            <div ref={box} aria-live="polite" className="messages">
              {!messages.length &&
                ["Summarize this topic", "Give me a practice question"].map(
                  (s) => (
                    <button className="btn my-1" key={s} onClick={() => ask(s)}>
                      {s}
                    </button>
                  ),
                )}
              {messages.map((s, i) => (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                >
                  {s}
                </motion.p>
              ))}
              {busy && <span className="animate-pulse">Typing…</span>}
            </div>
            <form
              className="flex"
              onSubmit={(e) => {
                e.preventDefault();
                ask(q);
              }}
            >
              <input
                placeholder="Ask about this document"
                aria-label="Question"
                value={q}
                onChange={(e) => input(e.target.value)}
              />
              <button aria-label="Send" disabled={busy}>
                <Send />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
