import type { NextRequest } from "next/server";
import { serveDocument } from "@/lib/doc-access";
import { marksheetData } from "@/lib/documents";

/** Admins can preview before publishing; colleges see a marksheet only once the result is published. */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/documents/marksheet/[id]">) {
  const { id } = await ctx.params;
  return serveDocument(req, () => marksheetData(id), (d) => (d.published_at ? null : "The result is not published yet."));
}
