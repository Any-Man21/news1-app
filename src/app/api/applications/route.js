import { auth, db } from "@/lib/auth";
import { isEmail, readJson, text } from "@/lib/validate";

export async function POST(request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) return Response.json({ error: "Please sign in to apply." }, { status: 401 });

    const body = await readJson(request);
    const application = {
      name: text(body.name, 100),
      email: text(body.email, 254),
      role: text(body.role, 100),
      message: text(body.message, 3000),
    };
    if (!application.name || !isEmail(application.email) || !application.role || !application.message) {
      return Response.json({ error: "Please complete every field." }, { status: 400 });
    }
    await db.collection("applications").insertOne({ ...application, userId: session.user.id, createdAt: new Date() });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Application failed:", error.message);
    return Response.json({ error: "We could not send that. Please try again." }, { status: 503 });
  }
}
