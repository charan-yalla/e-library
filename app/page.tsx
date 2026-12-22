"use client";
import { Suspense, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import {
  BookOpen,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  SquareTerminal,
  Zap,
  Cpu,
  Cog,
  ChartScatter,
  FileText,
  ChevronRight,
} from "lucide-react";
import {
  branches,
  keys,
  materials,
  featured,
  regs,
  semesters,
  types,
  matches,
  Material,
} from "./data";
import Reader from "./reader";
const icons = [SquareTerminal, Zap, Cpu, Cog, ChartScatter];
const browse = "/?view=browse";
const detail = (m: Material) => "/?id=" + m.id;
function Brand() {
  return (
    <Link href="/" className="brand">
      <BookOpen size={32} strokeWidth={2.3} />
      E-Library
    </Link>
  );
}
function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.48, delay }}
    >
      {children}
    </motion.div>
  );
}
function BookStack() {
  return (
    <div className="stack" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
const collections = [
  {
    label: "Study notes",
    type: "Notes",
    image: "/notes.png",
    caption: "Review one unit at a time.",
  },
  {
    label: "Previous papers",
    type: "Previous paper",
    image: "/papers.png",
    caption: "Practise with past exam formats.",
  },
  {
    label: "Study materials",
    type: "Study material",
    image: "/materials.png",
    caption: "Work through revision guides.",
  },
];
function Collections() {
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [reg, setReg] = useState("");
  const filters = new URLSearchParams({ branch, semester, reg });
  return (
    <>
      <section className="blockSection">
        <h2>Browse by resource type</h2>
        <div className="shelf">
          {collections.map(({ label, type, image, caption }, index) => (
            <Reveal key={type} delay={index * 0.07}>
              <Link href={browse + "&type=" + encodeURIComponent(type)}>
                <div className="plinth" aria-hidden="true">
                  <Image
                    src={image}
                    width={1536}
                    height={1024}
                    alt=""
                    sizes="(max-width:700px) 36vw, (max-width:1350px) 30vw, 400px"
                  />
                </div>
                <h3>
                  {label}
                  <ArrowUpRight size={21} />
                </h3>
                <small>{caption}</small>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <Reveal>
        <section className="exam">
          <div>
            <h2>Prepare for your exams</h2>
            <p>
              Choose your course to find practice papers and revision guides.
            </p>
            <div className="choices">
              {[
                {
                  label: "Branch",
                  options: keys,
                  value: branch,
                  set: setBranch,
                },
                {
                  label: "Semester",
                  options: semesters,
                  value: semester,
                  set: setSemester,
                },
                { label: "Regulation", options: regs, value: reg, set: setReg },
              ].map(({ label, options, value, set }) => (
                <select
                  aria-label={label}
                  key={label}
                  value={value}
                  onChange={(e) => set(e.target.value)}
                >
                  <option value="">{label}</option>
                  {options.map((v) => (
                    <option key={v} value={v}>
                      {label === "Semester" ? "Sem " : ""}
                      {v}
                    </option>
                  ))}
                </select>
              ))}
            </div>
            <div className="actions">
              <Link
                className="primary"
                href={browse + "&" + filters + "&type=Previous+paper"}
              >
                Find papers <ArrowRight />
              </Link>
              <Link
                className="btn"
                href={browse + "&" + filters + "&type=Study+material"}
              >
                Revision guides
              </Link>
            </div>
          </div>
          <BookStack />
        </section>
      </Reveal>
    </>
  );
}
function Home({ search }: { search: () => void }) {
  const { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 600], [0, 35]),
    reduce = useReducedMotion();
  return (
    <>
      <div
        className="opening"
        aria-hidden="true"
        onAnimationEnd={(e) => {
          if (e.animationName === "unveil")
            document.documentElement.classList.add("entered");
        }}
      >
        <BookStack />
        <span>E-Library</span>
      </div>
      <section className="hero">
        <div>
          <h1>
            {["Your engineering", "library, all in", "one place."].map(
              (s, i) => (
                <motion.span
                  key={s}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.08, duration: 0.55 }}
                >
                  {s}
                </motion.span>
              ),
            )}
          </h1>
          <Reveal delay={0.2}>
            <p>
              Find notes, revision guides and previous question papers for all
              eight semesters at JNTUH.
            </p>
            <div className="actions">
              <Link className="primary" href={browse}>
                Explore Materials <ArrowRight />
              </Link>
              <button className="btn" onClick={search}>
                <Search />
                Search Resources
              </button>
            </div>
          </Reveal>
        </div>
        <motion.div
          className="art"
          style={{ y: reduce ? 0 : y }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85 }}
        >
          <Image
            src="/campus.png"
            alt="An engraved university rising from an open book"
            width={1400}
            height={1120}
            priority
          />
        </motion.div>
      </section>
      <section className="blockSection">
        <Reveal>
          <div className="heading">
            <h2>Explore by branch</h2>
            <Link href={browse}>
              Browse all <ArrowRight />
            </Link>
          </div>
        </Reveal>
        <div className="branches">
          {keys.map((b, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={b} delay={i * 0.045}>
                <Link href={browse + "&branch=" + b}>
                  <Icon size={34} strokeWidth={1.5} />
                  <strong>
                    {b}
                    <ArrowUpRight size={16} />
                  </strong>
                  <small>{branches[b]}</small>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="blockSection">
        <Reveal>
          <h2>Browse by semester</h2>
          <div className="years">
            {[1, 2, 3, 4].map((year) => (
              <div key={year}>
                <b>Year {year}</b>
                {[year * 2 - 1, year * 2].map((s) => (
                  <Link key={s} href={browse + "&semester=" + s}>
                    Semester {s}
                    <ChevronRight />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      <Collections />
    </>
  );
}
function Rows({ list }: { list: Material[] }) {
  return list.map((m, i) => (
    <Reveal key={m.id} delay={Math.min(i, 4) * 0.04}>
      <Link className="row" href={detail(m)}>
        <FileText />
        <div className="grow">
          <b>{m.subject}</b>
          <small>
            {m.title} · {m.type}
          </small>
          <small>
            {m.branch} · Sem {m.semester} · {m.reg} · {m.code}
          </small>
        </div>
        <small>PDF · 1 page</small>
        <ArrowUpRight />
      </Link>
    </Reveal>
  ));
}
function Browse() {
  const params = useSearchParams(),
    router = useRouter(),
    q = params.get("q") || "";
  const filters = {
    branch: keys,
    reg: regs,
    semester: semesters,
    subject: [
      ...new Set(
        materials
          .filter(
            (m) =>
              (!params.get("branch") || m.branch === params.get("branch")) &&
              (!params.get("semester") ||
                m.semester === params.get("semester")),
          )
          .map((m) => m.subject),
      ),
    ],
    type: types,
  };
  const fields = Object.keys(filters) as (keyof typeof filters)[];
  const list = materials.filter(
    (m) =>
      fields.every((f) => !params.get(f) || params.get(f) === m[f]) &&
      matches(m, q),
  );
  const [limit, setLimit] = useState(15);
  return (
    <section className="page">
      <h2>{q ? "Results for “" + q + "”" : "Browse materials"}</h2>
      <div className="filters">
        {fields.map((f, i) => (
          <label key={f}>
            {
              ["Branch", "Regulation", "Semester", "Subject", "Resource type"][
                i
              ]
            }
            <select
              value={params.get(f) || ""}
              onChange={(e) => {
                const p = new URLSearchParams(params);
                p.set(f, e.target.value);
                if (f === "branch" || f === "semester") p.delete("subject");
                router.push("/?" + p, { scroll: false });
              }}
            >
              <option value="">All</option>
              {filters[f].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="heading">
        <span>{list.length} resources</span>
        <Link href={browse}>Clear filters</Link>
      </div>
      <Rows list={list.slice(0, limit)} />
      {list.length > limit && (
        <button className="btn my-6" onClick={() => setLimit(limit + 15)}>
          Show more
        </button>
      )}
      {!list.length && <p>Try another subject or clear your filters.</p>}
    </section>
  );
}
function Finder({ close }: { close: () => void }) {
  const [q, set] = useState(""),
    [index, select] = useState(-1),
    router = useRouter(),
    ref = useRef<HTMLDialogElement>(null);
  const [recent] = useState<string[]>(() =>
    JSON.parse(localStorage.recent || "[]"),
  );
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  const results = q.trim()
    ? materials.filter((m) => matches(m, q)).slice(0, 6)
    : featured.slice(0, 4);
  function go(term: string, m?: Material) {
    if (term)
      localStorage.recent = JSON.stringify(
        [...new Set([term, ...recent])].slice(0, 4),
      );
    close();
    router.push(m ? detail(m) : browse + "&q=" + encodeURIComponent(term));
  }
  return (
    <motion.dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      aria-label="Search resources"
    >
      <div className="finder">
        <div className="flex items-center gap-3">
          <Search />
          <input
            autoFocus
            placeholder="Subject, code, branch or semester"
            aria-label="Search"
            value={q}
            onChange={(e) => {
              set(e.target.value);
              select(-1);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown")
                select(Math.min(results.length - 1, index + 1));
              if (e.key === "ArrowUp") select(Math.max(-1, index - 1));
              if (e.key === "Enter") go(q.trim(), results[index]);
            }}
          />
          <button aria-label="Close search" onClick={close}>
            <X />
          </button>
        </div>
        {!q && recent.length > 0 && (
          <>
            <small>Recent searches</small>
            {recent.map((s) => (
              <button key={s} className="mr-4" onClick={() => go(s)}>
                {s}
              </button>
            ))}
          </>
        )}
        <small>{q ? "Matching resources" : "Suggested subjects"}</small>
        {results.map((m, i) => (
          <button
            className={"result " + (index === i ? "selected" : "")}
            key={m.id}
            onClick={() => go(q || m.subject, m)}
          >
            {m.subject}
            <small>
              {m.branch} · {m.reg} · Sem {m.semester} · {m.type}
            </small>
          </button>
        ))}
        {!results.length && <p>No matches found.</p>}
        <button className="primary mt-4" onClick={() => go(q.trim())}>
          View all results <ArrowRight />
        </button>
      </div>
    </motion.dialog>
  );
}
function App() {
  const params = useSearchParams(),
    view = params.get("view"),
    m = materials.find((x) => x.id === params.get("id"));
  const [open, show] = useState(false),
    [menu, toggle] = useState(false);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show(true);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const nav = (
    <>
      {[
        ["Home", "/"],
        ["Browse Materials", browse],
        ["About", "/?view=about"],
      ].map(([s, url], i) => (
        <Link
          key={s}
          onClick={() => toggle(false)}
          className={
            (m || view === "browse" ? 1 : view === "about" ? 2 : 0) === i
              ? "active"
              : ""
          }
          href={url}
        >
          {s}
        </Link>
      ))}
    </>
  );
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <div className="wrap bar">
          <Brand />
          <nav>{nav}</nav>
          <div className="tools">
            <button
              aria-label="Search resources"
              data-tip="Search · Ctrl / ⌘ K"
              onClick={() => {
                toggle(false);
                show(true);
              }}
            >
              <Search />
            </button>
            <button
              aria-label="Toggle theme"
              data-tip="Switch theme"
              onClick={() => {
                localStorage.theme = document.documentElement.classList.toggle(
                  "dark",
                )
                  ? "dark"
                  : "light";
              }}
            >
              <Moon />
              <Sun />
            </button>
            <button
              className="menu"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.nav
              className="mobile"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
            >
              {nav}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <motion.main
        key={params.toString()}
        className="wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {m ? (
          <Reader material={m} full={params.has("read")} />
        ) : view === "browse" ? (
          <Browse />
        ) : view === "about" ? (
          <section className="page">
            <h2>About E-Library</h2>
            <p>
              E-Library brings notes, revision guides and previous question
              papers together for JNTUH engineering students across five
              branches and eight semesters.
            </p>
            <p>
              This demonstration uses sample documents for R22 and R25. Course
              codes and semester assignments are illustrative.
            </p>
            <Link className="primary" href={browse}>
              Explore Materials <ArrowRight />
            </Link>
          </section>
        ) : (
          <Home search={() => show(true)} />
        )}
      </motion.main>
      <footer>
        <div className="wrap">
          <Brand />
          {nav}
          <Link href={browse + "&type=Notes"}>Notes</Link>
          <Link href={browse + "&type=Previous+paper"}>Question papers</Link>
          <a href="mailto:hello@e-library.example">Contact</a>
          <small>© 2026 E-Library</small>
        </div>
      </footer>
      <AnimatePresence>
        {open && <Finder close={() => show(false)} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
export default function Page() {
  return (
    <Suspense>
      <App />
    </Suspense>
  );
}
