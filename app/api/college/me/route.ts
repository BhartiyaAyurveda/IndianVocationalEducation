import type { NextRequest } from "next/server";
import { ok, unauthorized } from "@/lib/api";
import { getCollege } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const college = await getCollege(req);
  return college ? ok({ college }) : unauthorized();
}
