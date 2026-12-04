import type { NextRequest } from "next/server";
import { serveDocument } from "@/lib/doc-access";
import { enrollmentFormData } from "@/lib/documents";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/documents/enrollment/[id]">) {
  const { id } = await ctx.params;
  return serveDocument(req, () => enrollmentFormData(id));
}
