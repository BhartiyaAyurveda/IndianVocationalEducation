import { randomInt } from "node:crypto";

/** Readable random password (no 0/O/1/l look-alikes), shown to the admin once. */
export function newPassword(length = 10): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  return Array.from({ length }, () => chars[randomInt(chars.length)]).join("");
}
