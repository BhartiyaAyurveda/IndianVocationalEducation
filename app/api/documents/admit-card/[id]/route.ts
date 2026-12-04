import type { NextRequest } from "next/server";
import { serveDocument } from "@/lib/doc-access";
import { admitCardData } from "@/lib/documents";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/documents/admit-card/[id]">) {
  const { id } = await ctx.params;
  return serveDocument(req, () => admitCardData(id));
}
