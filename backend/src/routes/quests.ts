import { Router, Request, Response } from "express";

const router = Router();
const questEndpoint = process.env.QUEST_ENDPOINT!!;

router.get("/", async (req: Request, res: Response) => {
  const response = await fetch(questEndpoint, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });

  const data = await response.json();  
  res.status(response.status).json(data);
});

router.post("/", async (req: Request, res: Response) => {
  const response = await fetch(questEndpoint, {
    method: "POST",
    headers: { "Accept": "application/json" }
  });

  const data = await response.json();
  res.status(response.status).json(data);
});

router.delete("/", async (req: Request, res: Response) => {
  const response = await fetch(questEndpoint, {
    method: "DELETE",
    headers: { "Accept": "application/json" }
  });

  const data = await response.json();
  res.status(response.status).json(data);
})

export default router;
