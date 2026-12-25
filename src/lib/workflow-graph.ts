import {
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  LayoutGrid,
  Mail,
  MessageSquareQuote,
  User,
  Zap,
  type LucideIcon,
} from "lucide-react";

// The portfolio's section graph, shared by the 2D workflow view and the 3D pipeline view.

export type NodeKey =
  | "whoami"
  | "about"
  | "skills"
  | "experiences"
  | "projects"
  | "certificates"
  | "testimonials"
  | "github"
  | "hello";

export interface FlowNode {
  key: NodeKey;
  label: string;
  command: string;
  icon: LucideIcon;
  iconColor: string;
  /** Top-left corner on the 2D workflow canvas, in px. */
  x: number;
  y: number;
  trigger?: boolean;
}

export const NODE_SIZE = 64;
export const CANVAS_WIDTH = 860;
export const CANVAS_HEIGHT = 520;

// Order here is also the prev/next order inside the dialog and the guided tour order.
export const NODES: FlowNode[] = [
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

export const EDGES: [NodeKey, NodeKey][] = [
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
export const PARENT: Partial<Record<NodeKey, NodeKey>> = {
  about: "whoami",
  skills: "about",
  experiences: "skills",
  projects: "skills",
  certificates: "skills",
  testimonials: "experiences",
  github: "certificates",
  hello: "projects",
};

export const nodeByKey = Object.fromEntries(NODES.map((n) => [n.key, n])) as Record<NodeKey, FlowNode>;

export const edgeId = (from: NodeKey, to: NodeKey) => `${from}>${to}`;

/** Keys from the trigger to `key`, following PARENT. */
export function pathTo(key: NodeKey): NodeKey[] {
  const path: NodeKey[] = [key];
  let current = key;
  while (PARENT[current]) {
    current = PARENT[current]!;
    path.unshift(current);
  }
  return path;
}

/** Ids of the edges on the path from the trigger to `selected`. */
export function litEdges(selected: NodeKey | null): Set<string> {
  const lit = new Set<string>();
  if (!selected) return lit;
  const path = pathTo(selected);
  for (let i = 1; i < path.length; i++) lit.add(edgeId(path[i - 1], path[i]));
  return lit;
}

// 3D layout: derived from the 2D canvas so both views keep the same shape.
// 100 canvas px = 1 world unit, centred on the origin, y flipped (canvas y grows down).
const CENTER_X = (30 + 780 + NODE_SIZE) / 2;
const CENTER_Y = (90 + 370 + NODE_SIZE) / 2;
// Upper and lower branches are pushed back and forward a little for depth.
const DEPTH_BY_ROW: Record<number, number> = { 90: -0.9, 230: 0, 370: 0.9 };

export function position3d(node: FlowNode): [number, number, number] {
  const cx = node.x + NODE_SIZE / 2;
  const cy = node.y + NODE_SIZE / 2;
  return [(cx - CENTER_X) / 100, -(cy - CENTER_Y) / 100, DEPTH_BY_ROW[node.y] ?? 0];
}
