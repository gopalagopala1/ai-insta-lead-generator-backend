export type LeadIntent = "buy" | "price" | "delivery" | "inquiry" | "spam";

export type LeadStatus = "new" | "replied" | "closed";

export type Lead = {
  id: string;
  name: string;
  username: string;
  message: string;
  intent: LeadIntent;
  status: LeadStatus;
  suggestedReply: string;
  createdAt: string;
};

export type CreateLeadInput = Pick<Lead, "name" | "username" | "message">;
