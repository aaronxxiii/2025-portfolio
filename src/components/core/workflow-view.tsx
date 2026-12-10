import * as React from "react";
import { graphql, useStaticQuery, withPrefix } from "gatsby";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Code2,
  FolderGit2,
  LayoutGrid,
  Mail,
  MessageSquareQuote,
  User,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Skills from "@/components/core/skills";
import GithubCalendar from "@/components/core/github-calendar";
import Certificates from "@/components/core/certificates";
import Experiences from "@/components/core/experiences";
import Projects from "@/components/core/projects";
import Testimonials from "@/components/core/testimonials";
import Footer from "@/components/core/footer";

type NodeKey =
  | "whoami"
  | "about"
  | "skills"
  | "experiences"
  | "projects"
  | "certificates"
  | "testimonials"
  | "github"
  | "hello";

interface FlowNode {
  key: NodeKey;
  label: string;
  command: string;
  icon: LucideIcon;
  iconColor: string;
  x: number;
  y: number;
  trigger?: boolean;
}

const NODE_SIZE = 64;
const CANVAS_WIDTH = 860;
const CANVAS_HEIGHT = 520;

// Order here is also the prev/next order inside the modal.
const NODES: FlowNode[] = [
  { key: "whoami", label: "whoami", command: "$ whoami", icon: Zap, iconColor: "#facc15", x: 30, y: 230, trigger: true },
  { key: "about", label: "About", command: "$ cat about.md", icon: User, iconColor: "#93c5fd", x: 170, y: 230 },
  { key: "skills", label: "Skills", command: "$ cat skills.md", icon: Code2, iconColor: "#93c5fd", x: 310, y: 230 },
  { key: "experiences", label: "Experiences", command: "$ ls ./experiences/", icon: Briefcase, iconColor: "#c4b5fd", x: 470, y: 90 },
  { key: "projects", label: "Projects", command: "$ ls ./projects/", icon: FolderGit2, iconColor: "#c4b5fd", x: 470, y: 230 },
  { key: "certificates", label: "Certificates", command: "$ ls ./certificates/", icon: Award, iconColor: "#c4b5fd", x: 470, y: 370 },
  { key: "testimonials", label: "Testimonials", command: "$ cat ./testimonials/", icon: MessageSquareQuote, iconColor: "#4ade80", x: 630, y: 90 },
  { key: "github", label: "GitHub", command: "$ gh contribution-graph", icon: LayoutGrid, iconColor: "#4ade80", x: 630, y: 370 },
  { key: "hello", label: "Say hello", command: "end of workflow", icon: Mail, iconColor: "#4ade80", x: 780, y: 230 },
];

const EDGES: [NodeKey, NodeKey][] = [
  ["whoami", "about"],
  ["about", "skills"],
  ["skills", "experiences"],
  ["skills", "projects"],
  ["skills", "certificates"],
  ["experiences", "testimonials"],
  ["certificates", "github"],
  ["testimonials", "hello"],
  ["projects", "hello"],
  ["github", "hello"],
];

// One parent per node: the path that lights up when a node is opened.
const PARENT: Partial<Record<NodeKey, NodeKey>> = {
  about: "whoami",
  skills: "about",
  experiences: "skills",
  projects: "skills",
  certificates: "skills",
  testimonials: "experiences",
  github: "certificates",
  hello: "projects",
};

const nodeByKey = Object.fromEntries(NODES.map((n) => [n.key, n])) as Record<NodeKey, FlowNode>;

function edgePath(from: FlowNode, to: FlowNode) {
  const x1 = from.x + NODE_SIZE;
  const y1 = from.y + NODE_SIZE / 2;
  const x2 = to.x;
  const y2 = to.y + NODE_SIZE / 2;
  return `M${x1} ${y1} C${x1 + 40} ${y1}, ${x2 - 40} ${y2}, ${x2} ${y2}`;
}

function litEdges(selected: NodeKey | null) {
  const lit = new Set<string>();
  let key = selected;
  while (key && PARENT[key]) {
    lit.add(`${PARENT[key]}>${key}`);
    key = PARENT[key]!;
  }
  return lit;
}

function WorkflowView() {
  const data = useStaticQuery(graphql`
    query {
      markdownRemark(frontmatter: { templateKey: { eq: "home" } }) {
        frontmatter {
          about {
            name
            title
          }
          overview {
            body
          }
          socials {
            title
            link
          }
        }
      }
    }
  `);
  const frontmatter = data?.markdownRemark?.frontmatter;
  const name = frontmatter?.about?.name;
  const title = frontmatter?.about?.title;
  const overview = frontmatter?.overview?.body;
  const socials: { title: string; link: string }[] = frontmatter?.socials ?? [];

  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = React.useState<NodeKey | null>(null);
  const [seen, setSeen] = React.useState<Set<NodeKey>>(() => new Set());

  const open = (key: NodeKey) => {
    setSelected(key);
    setSeen((prev) => new Set(prev).add(key));
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  const close = () => dialogRef.current?.close();

  const lit = litEdges(selected);
  const index = selected ? NODES.findIndex((n) => n.key === selected) : -1;
  const prev = index > 0 ? NODES[index - 1] : null;
  const next = index >= 0 && index < NODES.length - 1 ? NODES[index + 1] : null;
  const current = selected ? nodeByKey[selected] : null;
  const parent = selected ? PARENT[selected] : undefined;

  const renderSection = (key: NodeKey) => {
    switch (key) {
      case "whoami":
        return (
          <div className="flex flex-col gap-2">
            <p className="text-2xl font-bold text-primary m-0">{name}</p>
            <p className="text-lg text-secondary m-0">{title}</p>
            <a
              href={withPrefix("/AaronJayMalabanan_Resume.pdf")}
              download="AaronJayMalabanan_Resume.pdf"
              className="text-primary hover:underline mt-2 inline-block"
            >
              Download résumé
            </a>
          </div>
        );
      case "about":
        return (
          <div className="flex flex-col gap-4 text-justify">
            <ReactMarkdown>{overview}</ReactMarkdown>
          </div>
        );
      case "skills":
        return <Skills />;
      case "experiences":
        return <Experiences />;
      case "projects":
        return <Projects />;
      case "certificates":
        return <Certificates />;
      case "testimonials":
        return <Testimonials />;
      case "github":
        return <GithubCalendar />;
      case "hello":
        return (
          <div className="flex flex-col gap-4">
            <p className="m-0">Thanks for running the whole workflow. Want to build something together?</p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.title}
                  href={s.link}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-md border border-primary text-primary hover:bg-accent transition-colors"
                >
                  {s.title}
                </a>
              ))}
            </div>
            <Footer />
          </div>
        );
    }
  };

  return (
    <div className="p-6 md:p-10">
      <header className="flex items-end justify-between gap-6">
        <div>
          <p className="text-muted-foreground text-sm mb-2">
            <span className="text-primary">$</span> n8n open portfolio.json
          </p>
          <h1 className="font-bold text-4xl m-0 p-0 text-primary">{name}</h1>
          <p className="m-0 mt-1 text-lg text-secondary">{title}</p>
        </div>
        <p className="text-muted-foreground text-xs m-0 text-right">
          click any node to open it
          <br />
          <span className="text-primary">
            {seen.size}/{NODES.length}
          </span>{" "}
          nodes executed
        </p>
      </header>

      <div
        className="relative mt-8 rounded-lg border border-border overflow-hidden"
        style={{
          backgroundColor: "var(--background)",
          backgroundImage: "radial-gradient(oklch(0.3 0.005 285) 1.2px, transparent 1.2px)",
          backgroundSize: "22px 22px",
        }}
      >
        <div className="relative mx-auto" style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}>
          <svg
            aria-hidden="true"
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
            className="absolute inset-0"
          >
            {EDGES.map(([from, to]) => {
              const d = edgePath(nodeByKey[from], nodeByKey[to]);
              const on = lit.has(`${from}>${to}`);
              return (
                <g key={`${from}>${to}`}>
                  <path d={d} stroke="var(--border)" strokeWidth={2} fill="none" />
                  {on && (
                    <path
                      d={d}
                      className="wf-wire"
                      stroke="var(--primary)"
                      strokeWidth={2}
                      fill="none"
                      strokeDasharray="14 82"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = node.key === selected;
            const isSeen = seen.has(node.key);
            return (
              <button
                key={node.key}
                type="button"
                onClick={() => open(node.key)}
                aria-label={`Open ${node.label}`}
                className="group absolute flex flex-col items-center gap-2 cursor-pointer bg-transparent border-0 p-0 m-0 font-[inherit] focus-visible:outline-none"
                style={{ left: node.x, top: node.y, width: NODE_SIZE }}
              >
                <span
                  className={[
                    "relative flex items-center justify-center bg-card transition-all duration-200",
                    "group-hover:-translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-primary",
                    isSelected
                      ? "border-2 border-primary shadow-[0_0_0_5px_rgba(74,222,128,0.15)]"
                      : isSeen
                        ? "border-[1.5px] border-primary/40"
                        : "border-[1.5px] border-border group-hover:border-primary/60",
                  ].join(" ")}
                  style={{
                    width: NODE_SIZE,
                    height: NODE_SIZE,
                    borderRadius: node.trigger ? "32px 10px 10px 32px" : 10,
                  }}
                >
                  <Icon aria-hidden="true" size={24} strokeWidth={1.75} color={node.iconColor} />
                  {isSeen && !isSelected && (
                    <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-background">
                      <Check aria-hidden="true" size={10} strokeWidth={3} />
                    </span>
                  )}
                </span>
                <span
                  className={`text-xs whitespace-nowrap ${isSelected ? "text-primary" : "text-foreground"}`}
                >
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-labelledby="wf-dialog-title"
        className="m-auto w-[min(1120px,92vw)] h-[min(680px,86vh)] p-0 rounded-xl border border-border bg-card text-foreground shadow-2xl backdrop:bg-black/70"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-4 border-b border-border px-5 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-primary bg-background">
                <current.icon aria-hidden="true" size={18} strokeWidth={1.75} color={current.iconColor} />
              </span>
              <div>
                <p className="text-muted-foreground text-xs m-0">{current.command}</p>
                <h2 id="wf-dialog-title" className="text-lg font-semibold text-primary m-0">
                  {current.label}
                </h2>
              </div>
              <span className="ml-auto text-xs text-primary">● executed</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-transparent text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>

            <div className="flex min-h-0 flex-1">
              <aside className="w-40 shrink-0 border-r border-border px-4 py-5 text-xs text-muted-foreground">
                <p className="tracking-wider m-0 mb-2">INPUT</p>
                <p className="text-sm text-foreground m-0">
                  {parent ? `from ${nodeByKey[parent].label}` : "trigger · page load"}
                </p>
              </aside>
              <div className="min-w-0 flex-1 overflow-y-auto px-8 py-6">{renderSection(current.key)}</div>
            </div>

            <div className="flex items-center justify-between border-t border-border px-5 py-3">
              <button
                type="button"
                onClick={() => prev && open(prev.key)}
                disabled={!prev}
                className="flex min-h-11 items-center gap-2 rounded-lg border border-border bg-transparent font-[inherit] px-4 text-sm text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer disabled:cursor-default disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground"
              >
                <ArrowLeft aria-hidden="true" size={14} /> {prev ? prev.label : "start"}
              </button>
              <span className="text-xs text-muted-foreground">
                node {index + 1} of {NODES.length}
              </span>
              <button
                type="button"
                onClick={() => next && open(next.key)}
                disabled={!next}
                className="flex min-h-11 items-center gap-2 rounded-lg border border-border bg-transparent font-[inherit] px-4 text-sm text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer disabled:cursor-default disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground"
              >
                {next ? next.label : "end"} <ArrowRight aria-hidden="true" size={14} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

export default WorkflowView;
