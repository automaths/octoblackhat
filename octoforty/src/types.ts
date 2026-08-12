export type NodeKind =
  | "project"
  | "piscine"
  | "big_project"
  | "exam"
  | "rush"
  | "inner_solo"
  | "inner_planet"
  | "inner_satellite"
  | "inner_linked"
  | "inner_big"
  | "inner_exam";

export type NodeState =
  | "unavailable"
  | "available"
  | "in_progress"
  | "done"
  | "not_recommended";

export type EdgeRef = {
  parent_id: number;
  points: [number, number][];
};

export type GraphNode = {
  id: number;
  project_id: number;
  slug: string;
  name: string;
  kind: NodeKind;
  state: NodeState;
  x: number;
  y: number;
  by: EdgeRef[];
  description: string;
  rules: string;
  difficulty: number | null;
  duration: string;
  final_mark: number | null;
};
