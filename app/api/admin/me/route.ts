import type { NextRequest } from "next/server";
import { ok, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const admin = await getAdmin(req);
  return admin ? ok({ admin }) : unauthorized();
}
