import { logout } from "@/lib/login";
import { ADMIN_COOKIE } from "@/lib/session-token";

export const POST = () => logout(ADMIN_COOKIE);
