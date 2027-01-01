"use server";

import { createHash, randomBytes } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export type ApiTokenRow = {
  id: string;
  prefix: string;
  createdAt: string;
  lastUsedAt: string | null;
  revoked: boolean;
};

// Must match Go's token.HashToken: lowercase hex sha256 of the raw token.
function hashToken(raw: string) {
  return createHash("sha256").update(raw).digest("hex");
}

async function requireUserId() {
  const session = await getSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session.user.id;
}

export async function listApiTokens(): Promise<ApiTokenRow[]> {
  const userId = await requireUserId();
  const tokens = await prisma.apiToken.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  return tokens.map((t) => ({
    id: t.id,
    prefix: t.tokenPrefix,
    createdAt: t.createdAt.toISOString(),
    lastUsedAt: t.lastUsedAt?.toISOString() ?? null,
    revoked: t.revokedAt !== null,
  }));
}

// Returns the raw token exactly once; only its hash is stored.
export async function createApiToken(): Promise<string> {
  const userId = await requireUserId();
  const raw = `pl_${randomBytes(16).toString("hex")}`;
  await prisma.apiToken.create({
    data: {
      userId,
      tokenPrefix: raw.slice(0, 8),
      tokenHash: hashToken(raw),
    },
  });
  return raw;
}

export async function revokeApiToken(id: string): Promise<void> {
  const userId = await requireUserId();
  await prisma.apiToken.updateMany({
    where: { id, userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}
