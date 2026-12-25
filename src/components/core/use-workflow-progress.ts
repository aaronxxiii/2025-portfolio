import * as React from "react";
import type { NodeKey } from "@/lib/workflow-graph";

/** Which section is selected, which have been opened ("executed"), and whether the dialog is open. */
export function useWorkflowProgress() {
  const [selected, setSelected] = React.useState<NodeKey | null>(null);
  const [seen, setSeen] = React.useState<Set<NodeKey>>(() => new Set());
  const [isOpen, setIsOpen] = React.useState(false);

  const open = React.useCallback((key: NodeKey) => {
    setSelected(key);
    setSeen((prev) => (prev.has(key) ? prev : new Set(prev).add(key)));
    setIsOpen(true);
  }, []);

  // Closing keeps the selection, so its path stays lit.
  const close = React.useCallback(() => setIsOpen(false), []);

  return { selected, seen, isOpen, open, close };
}
