import express, { Request, Response, Router } from "express";
import fs from "fs";
import path from "path";

const app = express();
const router = Router();

const routesPath = path.join(__dirname, "routes");
fs.readdirSync(__dirname + "/routes").forEach((file) => {
  const filePath = path.join(routesPath, file);
  const route = require(filePath);
  const routeName = "/" + file.split(".")[0];

  const routerModule = route.default || route;
  router.use(routeName, routerModule);
})

app.use(express.json());
app.use("/api", router);

app.listen(3000, () => {
  console.log("Server listening on port :3000");
});
