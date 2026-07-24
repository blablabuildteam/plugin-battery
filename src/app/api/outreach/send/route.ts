import { NextResponse } from "next/server";
import {
  assertOutreachAuth,
  getOutreachConfig,
  sendOutreachMessages,
} from "@/lib/outreach/send";
import type { OutreachMessage } from "@/lib/outreach/types";

export const runtime = "nodejs";

type Body = {
  messages?: OutreachMessage[];
  /** If true, only send messages with status ready */
  onlyReady?: boolean;
};

export async function POST(request: Request) {
  const auth = request.headers.get("authorization");
  if (!assertOutreachAuth(auth)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { apiKey, autoSend, dailyLimit } = getOutreachConfig();
  if (!apiKey) {
    return NextResponse.json(
      { error: "RESEND_API_KEY not configured on server" },
      { status: 503 },
    );
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const incoming = body.messages ?? [];
  if (!incoming.length) {
    return NextResponse.json({ error: "No messages" }, { status: 400 });
  }

  // Safety: API always allows send when authorized (agent or dashboard).
  // OUTREACH_AUTO_SEND is documented for the Cursor agent policy, not a hard API block.
  void autoSend;

  const candidates = body.onlyReady
    ? incoming.filter((m) => m.status === "ready" || m.status === "queued")
    : incoming;

  const results = await sendOutreachMessages(candidates);

  return NextResponse.json({
    ok: true,
    dailyLimit,
    sent: results.filter((r) => r.status === "sent").length,
    failed: results.filter((r) => r.status === "failed").length,
    results,
  });
}

export async function GET(request: Request) {
  const auth = request.headers.get("authorization");
  if (!assertOutreachAuth(auth)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const cfg = getOutreachConfig();
  return NextResponse.json({
    ok: true,
    from: cfg.from,
    autoSend: cfg.autoSend,
    dailyLimit: cfg.dailyLimit,
    resendConfigured: Boolean(cfg.apiKey),
  });
}
