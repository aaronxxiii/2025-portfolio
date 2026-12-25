import * as React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { Check } from "lucide-react";
import SectionDialog from "@/components/core/section-dialog";
import { useWorkflowProgress } from "@/components/core/use-workflow-progress";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  EDGES,
  NODES,
  NODE_SIZE,
  edgeId,
  litEdges,
  nodeByKey,
  type FlowNode,
} from "@/lib/workflow-graph";

function edgePath(from: FlowNode, to: FlowNode) {
  const x1 = from.x + NODE_SIZE;
  const y1 = from.y + NODE_SIZE / 2;
  const x2 = to.x;
  const y2 = to.y + NODE_SIZE / 2;
  return `M${x1} ${y1} C${x1 + 40} ${y1}, ${x2 - 40} ${y2}, ${x2} ${y2}`;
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
        }
      }
    }
  `);
  const name = data?.markdownRemark?.frontmatter?.about?.name;
  const title = data?.markdownRemark?.frontmatter?.about?.title;

  const { selected, seen, isOpen, open, close } = useWorkflowProgress();
  const lit = litEdges(selected);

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
              const on = lit.has(edgeId(from, to));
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

      <SectionDialog selected={selected} isOpen={isOpen} onOpen={open} onClose={close} />
    </div>
  );
}

export default WorkflowView;
