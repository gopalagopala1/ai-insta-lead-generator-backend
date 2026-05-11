import { Router } from "express";
import {
  addLead,
  changeLeadStatus,
  listLeads
} from "../controllers/leads.controller";

const router = Router();

router.get("/", listLeads);
router.post("/", addLead);
router.patch("/:id/status", changeLeadStatus);

export default router;
