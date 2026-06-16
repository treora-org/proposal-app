import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createEvent, type EventAttributes } from "ics";
import { Resend } from "resend";

const TO = process.env.INVITE_TO || "treora.admin@gmail.com";
const FROM = process.env.INVITE_FROM || "Proposal <onboarding@resend.dev>";

type Body = {
  date?: string; // "YYYY-MM-DD"
  time?: string; // "HH:MM"
  food?: string;
  foodEmoji?: string;
};

function parseBody(req: VercelRequest): Body {
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return (req.body as Body) || {};
}

function buildIcs(date: string, time: string, food: string): string | null {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  if ([y, m, d, hh, mm].some((n) => Number.isNaN(n))) return null;

  const event: EventAttributes = {
    title: "Our Date 💕",
    description: `A date is set! On the menu: ${food}. Be ready 1 hour early — I'll come and get you. 💗`,
    start: [y, m, d, hh, mm],
    duration: { hours: 2 },
    status: "CONFIRMED",
    busyStatus: "BUSY",
    organizer: { name: "Your Person", email: TO },
    alarms: [
      {
        action: "display",
        description: "Be ready — our date is in 1 hour! 💕",
        trigger: { hours: 1, minutes: 0, before: true },
      },
    ],
  };

  const { error, value } = createEvent(event);
  if (error || !value) return null;
  return value;
}

function emailHtml(
  food: string,
  foodEmoji: string,
  dateLabel: string,
  timeLabel: string,
  pickupLabel: string
): string {
  return `
  <div style="font-family: 'Nunito', Arial, sans-serif; background:#fdf2f8; padding:32px; border-radius:20px; color:#3a1320; max-width:480px; margin:auto;">
    <h1 style="font-family: Georgia, serif; color:#be185d; font-size:28px; margin:0 0 8px;">She said YES 💗</h1>
    <p style="font-size:16px; line-height:1.6; margin:0 0 16px;">A date is officially set. Here are the details:</p>
    <div style="background:#ffffff; border:1px solid #f7c8da; border-radius:16px; padding:16px 20px; font-size:16px;">
      <p style="margin:6px 0;">📅 <strong>Date:</strong> ${dateLabel}</p>
      <p style="margin:6px 0;">⏰ <strong>Time:</strong> ${timeLabel}</p>
      <p style="margin:6px 0;">${foodEmoji} <strong>Food:</strong> ${food}</p>
      <p style="margin:6px 0;">🚗 <strong>Pickup:</strong> Be ready by ${pickupLabel} (1 hour early)</p>
    </div>
    <p style="font-size:15px; line-height:1.6; margin:16px 0 0;">A calendar invite is attached with a reminder set for 1 hour before. 💕</p>
  </div>`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "Email service not configured (missing RESEND_API_KEY)" });
  }

  const { date, time, food = "a lovely meal", foodEmoji = "🍽️" } =
    parseBody(req);
  if (!date || !time) {
    return res.status(400).json({ error: "Missing date or time" });
  }

  const eventDate = new Date(`${date}T${time}`);
  const pickup = new Date(eventDate.getTime() - 60 * 60_000);
  const dateLabel = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const timeLabel = eventDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const pickupLabel = pickup.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const ics = buildIcs(date, time, food);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      subject: "💕 Our Date is Set!",
      html: emailHtml(food, foodEmoji, dateLabel, timeLabel, pickupLabel),
      attachments: ics
        ? [
            {
              filename: "our-date.ics",
              content: Buffer.from(ics).toString("base64"),
            },
          ]
        : undefined,
    });

    if (error) {
      return res.status(502).json({ error: error.message });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to send";
    return res.status(500).json({ error: message });
  }
}
