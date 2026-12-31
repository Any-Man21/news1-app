import { db } from "@/lib/auth";
import { isEmail, readJson } from "@/lib/validate";

export async function POST(request) {
  const { email } = await readJson(request);
  if (!isEmail(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  try {
    await db.collection("newsletter").updateOne(
      { email: email.toLowerCase() },
      { $setOnInsert: { email: email.toLowerCase(), createdAt: new Date() } },
      { upsert: true },
    );
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Newsletter sign-up failed:", error.message);
    return Response.json({ error: "We could not save that. Please try again." }, { status: 503 });
  }
}
