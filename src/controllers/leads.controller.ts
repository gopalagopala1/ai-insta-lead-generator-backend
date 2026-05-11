import { NextFunction, Request, Response } from "express";
import {
  createLead,
  getLeads,
  updateLeadStatus
} from "../services/leads.service";
import { CreateLeadInput, LeadStatus } from "../types/lead";
import { errorResponse, successResponse } from "../utils/response";

const allowedStatuses: LeadStatus[] = ["new", "replied", "closed"];

const isCreateLeadInput = (body: unknown): body is CreateLeadInput => {
  if (!body || typeof body !== "object") {
    return false;
  }

  const candidate = body as Partial<Record<keyof CreateLeadInput, unknown>>;

  return (
    typeof candidate.name === "string" &&
    typeof candidate.username === "string" &&
    typeof candidate.message === "string" &&
    candidate.message.trim().length > 0
  );
};

export const listLeads = (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    return successResponse({
      res,
      message: "Leads fetched successfully",
      data: getLeads()
    });
  } catch (error) {
    return next(error);
  }
};

export const addLead = (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!isCreateLeadInput(req.body)) {
      return errorResponse({
        res,
        message: "Lead message is required",
        statusCode: 400
      });
    }

    const lead = createLead({
      name: req.body.name.trim(),
      username: req.body.username.trim(),
      message: req.body.message.trim()
    });

    return successResponse({
      res,
      message: "Lead created successfully",
      data: lead,
      statusCode: 201
    });
  } catch (error) {
    return next(error);
  }
};

export const changeLeadStatus = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { status } = req.body as { status?: LeadStatus };

    if (!status || !allowedStatuses.includes(status)) {
      return errorResponse({
        res,
        message: "Invalid lead status",
        statusCode: 400
      });
    }

    const lead = updateLeadStatus(id, status);

    if (!lead) {
      return errorResponse({
        res,
        message: "Lead not found",
        statusCode: 404
      });
    }

    return successResponse({
      res,
      message: "Lead status updated successfully",
      data: lead
    });
  } catch (error) {
    return next(error);
  }
};
