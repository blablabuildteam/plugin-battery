export type OutreachMessage = {
  id: string;
  domain: string;
  to: string;
  subject: string;
  bodyText: string;
  assetUrl?: string;
  score?: number;
  /** queued | ready | sent | failed | blocked */
  status: "queued" | "ready" | "sent" | "failed" | "blocked";
  createdAt: string;
  sentAt?: string;
  error?: string;
  resendId?: string;
};

export type OutreachOutbox = {
  updatedAt: string;
  messages: OutreachMessage[];
};
