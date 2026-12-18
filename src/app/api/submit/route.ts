import { NextResponse } from "next/server";

interface SubmitBody {
  formType?: string;
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  [key: string]: unknown;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as SubmitBody;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const formType =
      typeof body.formType === "string" ? body.formType.trim() : "contact";

    if (!name || !email || !phone || !city) {
      return NextResponse.json(
        { error: "Please fill in all required fields (name, phone, email, city)." },
        { status: 400 }
      );
    }

    const referenceId = `LRS-${formType.slice(0, 4).toUpperCase()}-${Date.now()
      .toString(36)
      .toUpperCase()}`;

    // Optional Google Apps Script / Google Sheet Webhook forwarder
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            submittedAt: new Date().toISOString(),
            ...body,
          }),
        });
      } catch (webhookErr) {
        console.error("[LRS Form Webhook Error]", webhookErr);
      }
    }

    console.info(`[LRS Submission Recorded] ${referenceId}`, {
      formType,
      name,
      city,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
