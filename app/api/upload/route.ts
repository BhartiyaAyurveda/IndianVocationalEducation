import ImageKit from "imagekit";
import type { NextRequest } from "next/server";
import { fail, ok, unauthorized } from "@/lib/api";
import { getAdmin, getCollege } from "@/lib/auth";

const imagekit = new ImageKit({
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
});

// Photos and signatures are printed on documents, so they must be images; the rest may also be PDFs.
const RULES = {
  photo: { types: ["image/jpeg", "image/png"], maxKb: 500 },
  signature: { types: ["image/jpeg", "image/png"], maxKb: 300 },
  document: { types: ["image/jpeg", "image/png", "application/pdf"], maxKb: 2048 },
} as const;

export async function POST(req: NextRequest) {
  const owner = (await getCollege(req))?.id ?? ((await getAdmin(req)) ? "admin" : null);
  if (!owner) return unauthorized();

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  const kind = String(form?.get("kind") ?? "document") as keyof typeof RULES;
  const rule = RULES[kind];
  if (!rule || !(file instanceof File)) return fail("Choose a file to upload.");
  if (!(rule.types as readonly string[]).includes(file.type)) return fail(`Allowed: ${rule.types.map((t) => t.split("/")[1].toUpperCase()).join(", ")}.`);
  if (file.size > rule.maxKb * 1024) return fail(`File is too large (max ${rule.maxKb} KB).`);

  const ext = { "image/jpeg": "jpg", "image/png": "png", "application/pdf": "pdf" }[file.type as string];
  try {
    const res = await imagekit.upload({
      file: Buffer.from(await file.arrayBuffer()),
      fileName: `${kind}.${ext}`,
      folder: `/ivec/registrations/${owner}`,
      useUniqueFileName: true,
    });
    return ok({ url: res.url });
  } catch (e) {
    console.error("[upload]", (e as Error).message);
    return fail("Upload failed. Please try again.", 502);
  }
}
