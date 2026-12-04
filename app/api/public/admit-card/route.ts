import type { NextRequest } from "next/server";
import { publicLookup } from "@/lib/public-lookup";

export const POST = (req: NextRequest) => publicLookup(req, "admit-card");
