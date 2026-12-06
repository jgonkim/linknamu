// 서버(API 라우트)에서만 사용합니다. 클라이언트 컴포넌트에서 import하지 마세요.
import { MongoClient, type Collection } from "mongodb";

// clicks 컬렉션 문서 형태: 링크 id를 _id로 쓰고, 누적 클릭 수를 count에 저장합니다.
export type ClickDoc = { _id: string; count: number };

const uri = process.env.MONGODB_URI;

// 개발 중 핫 리로드나 서버리스 재사용 시 연결이 계속 늘어나지 않도록
// 클라이언트를 전역에 한 번만 만들어 재사용합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다 (.env.local 확인).");
  }
  globalForMongo._mongoClientPromise ??= new MongoClient(uri).connect();
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  // DB 이름은 연결 문자열의 경로(/linknamu)를 따릅니다.
  return client.db().collection<ClickDoc>("clicks");
}
