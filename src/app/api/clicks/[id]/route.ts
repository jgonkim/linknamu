import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const validIds = new Set(links.map((link) => link.id));

// POST /api/clicks/github → 해당 링크의 클릭 수를 1 올리고 { count } 반환
export async function POST(_req: Request, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // 등록된 링크만 집계해서 아무 id로나 문서가 생기지 않게 합니다.
  if (!validIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  try {
    const clicks = await getClicksCollection();
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 증가 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
