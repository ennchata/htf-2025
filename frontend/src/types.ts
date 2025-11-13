export type Expect<T> = T | null | undefined;

export type Quest = {
  id: string;
  teamId: string;
  closed: boolean;
  problems: QuestProblem[]
}

export type QuestProblem = {
  name: string,
  description: string,
  solved: boolean,
  score: number,
  badgeUrl: string,
  mission: QuestMission[]
}

export type QuestMission = {
  id: string,
  name: string,
  objective: string,
  parameters: string,
  difficulty: number,
  remainingAttempts: string,
  solved: boolean,
  effect: string
}

export interface StatisticsResponse {
    aggregate: Aggregate;
    teams: Team[];
}

export interface Aggregate {
    totalTeams: number;
    activeQuests: number;
    globalEffects: Effect[]; // refine Effect shape if you know it
}

export interface Effect {
    effectType: string;
    totalValue: number;
}

export interface Team {
    name: string;
    score: number;
    appliedEffects: Effect[]; // or string[] if effects are identifiers
}
