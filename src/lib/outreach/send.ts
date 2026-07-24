import { Resend } from "resend";
import type { OutreachMessage } from "./types";

const DEFAULT_LIMIT = 5;

export function getOutreachConfig() {
  const apiKey = process.env.RESEND_API_KEY ?? "";
  const from =
    process.env.OUTREACH_FROM ?? "Voltguide Redactie <redactie@voltguide.nl>";
  const replyTo = process.env.OUTREACH_REPLY_TO ?? "redactie@voltguide.nl";
  const secret = process.env.OUTREACH_SECRET ?? "";
  const autoSend = process.env.OUTREACH_AUTO_SEND === "true";
  const dailyLimit = Number(process.env.OUTREACH_DAILY_LIMIT ?? DEFAULT_LIMIT);
  return { apiKey, from, replyTo, secret, autoSend, dailyLimit };
}

export function assertOutreachAuth(header: string | null): boolean {
  const { secret } = getOutreachConfig();
  if (!secret) return false;
  if (!header) return false;
  const token = header.startsWith("Bearer ") ? header.slice(7) : header;
  return token === secret;
}

export async function sendOutreachMessages(
  messages: OutreachMessage[],
): Promise<OutreachMessage[]> {
  const { apiKey, from, replyTo, dailyLimit } = getOutreachConfig();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY ontbreekt");
  }

  const resend = new Resend(apiKey);
  const batch = messages.slice(0, Math.max(1, Math.min(dailyLimit, 10)));
  const results: OutreachMessage[] = [];

  for (const msg of batch) {
    if (!msg.to || !msg.to.includes("@")) {
      results.push({
        ...msg,
        status: "failed",
        error: "Geen geldig e-mailadres",
      });
      continue;
    }

    try {
      const { data, error } = await resend.emails.send({
        from,
        to: msg.to,
        replyTo,
        subject: msg.subject,
        text: msg.bodyText,
      });

      if (error) {
        results.push({
          ...msg,
          status: "failed",
          error: error.message,
        });
        continue;
      }

      results.push({
        ...msg,
        status: "sent",
        sentAt: new Date().toISOString(),
        resendId: data?.id,
      });
    } catch (e) {
      results.push({
        ...msg,
        status: "failed",
        error: e instanceof Error ? e.message : "Send failed",
      });
    }
  }

  return results;
}
