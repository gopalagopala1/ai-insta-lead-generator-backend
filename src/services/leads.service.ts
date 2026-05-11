import { randomUUID } from "crypto";
import { CreateLeadInput, Lead, LeadIntent, LeadStatus } from "../types/lead";

const leads: Lead[] = [];

const suggestedReplies: Record<LeadIntent, string> = {
  price: "Thanks for your interest! I’ll share the price details with you.",
  buy: "Great! Please share your delivery details to continue.",
  delivery: "Yes, we can help with delivery details.",
  spam: "This message looks suspicious and may need review.",
  inquiry: "Thanks for reaching out! How can we help you?"
};

export const detectIntent = (message: string): LeadIntent => {
  const normalizedMessage = message.toLowerCase();

  if (/\b(price|kitna|cost|rate)\b/.test(normalizedMessage)) {
    return "price";
  }

  if (/\b(buy|order|interested|lena hai)\b/.test(normalizedMessage)) {
    return "buy";
  }

  if (/\b(delivery|ship|deliver)\b/.test(normalizedMessage)) {
    return "delivery";
  }

  if (/\b(spam|fake|scam)\b/.test(normalizedMessage)) {
    return "spam";
  }

  return "inquiry";
};

export const generateSuggestedReply = (intent: LeadIntent): string => {
  return suggestedReplies[intent];
};

export const getLeads = (): Lead[] => {
  return leads;
};

export const createLead = (input: CreateLeadInput): Lead => {
  const intent = detectIntent(input.message);

  const lead: Lead = {
    id: randomUUID(),
    name: input.name,
    username: input.username,
    message: input.message,
    intent,
    status: "new",
    suggestedReply: generateSuggestedReply(intent),
    createdAt: new Date().toISOString()
  };

  leads.unshift(lead);

  return lead;
};

export const updateLeadStatus = (
  id: string,
  status: LeadStatus
): Lead | null => {
  const lead = leads.find((item) => item.id === id);

  if (!lead) {
    return null;
  }

  lead.status = status;

  return lead;
};
