import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

// GET /api/clicks → { counts: { github: 42, blog: 7, email: 0 } }
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 DB에서 최신 값을 읽습니다.
  await connection();

  try {
    const clicks = await getClicksCollection();
    const ids = links.map((link) => link.id);
    const docs = await clicks.find({ _id: { $in: ids } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
