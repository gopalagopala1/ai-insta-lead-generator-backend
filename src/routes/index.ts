import { Router } from "express";
import leadsRoutes from "./leads.routes";
import { successResponse } from "../utils/response";

const router = Router();

router.get("/health", (_req, res) => {
  return successResponse({
    res,
    message: "Backend running"
  });
});

router.use("/leads", leadsRoutes);

export default router;
