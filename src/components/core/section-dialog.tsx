import * as React from "react";
import { graphql, useStaticQuery, withPrefix } from "gatsby";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Skills from "@/components/core/skills";
import GithubCalendar from "@/components/core/github-calendar";
import Certificates from "@/components/core/certificates";
import Experiences from "@/components/core/experiences";
import Projects from "@/components/core/projects";
import Testimonials from "@/components/core/testimonials";
import Footer from "@/components/core/footer";
import { NODES, PARENT, nodeByKey, type NodeKey } from "@/lib/workflow-graph";

interface SectionDialogProps {
  selected: NodeKey | null;
  isOpen: boolean;
  /** Called by prev/next to open another section. */
  onOpen: (key: NodeKey) => void;
  /** Called when the dialog closes: close button, Escape or backdrop click. */
  onClose: () => void;
  /** Replaces the default "next" behaviour, e.g. to advance a guided tour. */
  onNext?: () => void;
}

const navButton =
  "flex min-h-11 items-center gap-2 rounded-lg border border-border bg-transparent font-[inherit] px-4 text-sm text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer disabled:cursor-default disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground";

function SectionDialog({ selected, isOpen, onOpen, onClose, onNext }: SectionDialogProps) {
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

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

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
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current?.close();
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
              onClick={() => dialogRef.current?.close()}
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
            <button type="button" onClick={() => prev && onOpen(prev.key)} disabled={!prev} className={navButton}>
              <ArrowLeft aria-hidden="true" size={14} /> {prev ? prev.label : "start"}
            </button>
            <span className="text-xs text-muted-foreground">
              node {index + 1} of {NODES.length}
            </span>
            <button
              type="button"
              onClick={() => {
                if (onNext) onNext();
                else if (next) onOpen(next.key);
              }}
              disabled={!next && !onNext}
              className={navButton}
            >
              {next ? next.label : "end"} <ArrowRight aria-hidden="true" size={14} />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default SectionDialog;
