import { auth, db } from "@/lib/auth";
import { getStory } from "@/lib/news";
import { readJson, text } from "@/lib/validate";

const present = ({ _id, name, body, createdAt }) => ({ id: String(_id), name, body, createdAt });
const failed = (error) => {
  console.error("Comments failed:", error.message);
  return Response.json({ error: "Comments are unavailable right now." }, { status: 503 });
};

export async function GET(request) {
  const story = request.nextUrl.searchParams.get("story");
  if (!story || !getStory(story)) return Response.json({ error: "Unknown story." }, { status: 404 });
  try {
    const comments = await db.collection("comments").find({ story }).sort({ createdAt: -1 }).limit(50).toArray();
    return Response.json({ comments: comments.map(present) });
  } catch (error) {
    return failed(error);
  }
}

export async function POST(request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) return Response.json({ error: "Please sign in to comment." }, { status: 401 });

    const data = await readJson(request);
    const body = text(data.body, 1000);
    const story = text(data.story, 200);
    if (!body) return Response.json({ error: "Write something first." }, { status: 400 });
    if (!getStory(story)) return Response.json({ error: "Unknown story." }, { status: 404 });

    const comment = { story, body, name: session.user.name, userId: session.user.id, createdAt: new Date() };
    const { insertedId } = await db.collection("comments").insertOne(comment);
    return Response.json({ comment: present({ ...comment, _id: insertedId }) }, { status: 201 });
  } catch (error) {
    return failed(error);
  }
}
