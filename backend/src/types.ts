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
