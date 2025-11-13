import { Router, Request, Response } from "express";
import { Quest } from "../types";

const router = Router();
const questEndpoint = process.env.QUEST_ENDPOINT!!;
const missionEndpoint = process.env.MISSION_ENDPOINT!!;

router.get("/", async (req: Request, res: Response) => {
  const response = await fetch(questEndpoint, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });

  const data = await response.json() as Quest;
  if (data.closed) return res.status(404);

  res.status(response.status).json(data.problems);
});


router.get("/mission/:id", async (req: Request, res: Response) => {
  const id = req.params["id"];
  const response = await fetch(questEndpoint, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });

  const data = await response.json() as Quest;
  data.problems.forEach((problem) => {
    const mission = problem.mission.find((mission) => mission.id == id);

    if (mission) {
      res.status(200).json(mission);
      return;
    }
  });

  res.status(404);
});

router.post("/mission/:id", async (req: Request, res: Response) => {
  const solution = encodeURIComponent((req.body["solution"] as string).trim());
  const response = await fetch(
    missionEndpoint + `/${req.params["id"]}/solution?result=${solution}`,
  {
    method: "POST",
    headers: { "Accept": "application/json" }
  });

  const data = await response.json();
  res.status(response.status).json(data);
});

export default router;
