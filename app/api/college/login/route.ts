import type { NextRequest } from "next/server";
import { login } from "@/lib/login";

export const POST = (req: NextRequest) => login(req, "college");
