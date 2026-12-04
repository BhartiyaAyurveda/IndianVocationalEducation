import { logout } from "@/lib/login";
import { COLLEGE_COOKIE } from "@/lib/session-token";

export const POST = () => logout(COLLEGE_COOKIE);
