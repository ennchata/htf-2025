import { Router, Request, Response } from "express";

const router = Router();
const dashboardEndpoint = process.env.DASHBOARD_ENDPOINT!!;

router.get("/", async (req: Request, res: Response) => {
  const response = await fetch(dashboardEndpoint, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });

  const data = await response.json();  
  res.status(response.status).json(data);
});

export default router;
