import { NextResponse } from "next/server";
import { z } from "zod";
import { google } from "googleapis";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().optional().default(""),
  email: z.string().optional().default(""),
  address: z.string().min(6),
  serviceSlugs: z.array(z.string()).min(1),
  budgetBand: z.string().optional().default(""),
  timeline: z.string().optional().default(""),
  details: z.string().optional().default(""),
});

function getEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());

    const sheetId = getEnv("GOOGLE_SHEETS_ID");
    const sheetTab = process.env.GOOGLE_SHEETS_TAB ?? "Leads";

    const clientEmail = getEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL");
    const privateKey = getEnv("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n");

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const timestamp = new Date().toISOString();

    const row = [
      timestamp,
      data.name,
      data.phone ?? "",
      data.email ?? "",
      data.address,
      data.serviceSlugs.join(","),
      data.budgetBand ?? "",
      data.timeline ?? "",
      data.details ?? "",
      "website",
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: `${sheetTab}!A1`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [row],
      },
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return new NextResponse(message, { status: 400 });
  }
}
