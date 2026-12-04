// Signing and checking login cookies. No database access here, so proxy.ts can use it too.
import { jwtVerify, SignJWT } from "jose";

export const ADMIN_COOKIE = "ivec_admin";
export const COLLEGE_COOKIE = "ivec_college";
export const SESSION_HOURS = 12;

export type Role = "admin" | "college";
export type SessionClaims = { sub: string; role: Role; name: string };

const key = () => new TextEncoder().encode(process.env.JWT_SECRET);

export async function signSession(claims: SessionClaims): Promise<string> {
  return new SignJWT({ role: claims.role, name: claims.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(claims.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_HOURS}h`)
    .sign(key());
}

export async function readSession(token: string | undefined, role: Role): Promise<SessionClaims | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    if (payload.role !== role || typeof payload.sub !== "string") return null;
    return { sub: payload.sub, role, name: String(payload.name ?? "") };
  } catch {
    return null;
  }
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_HOURS * 3600,
};
