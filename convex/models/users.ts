import { QueryCtx, MutationCtx } from "../_generated/server";
import { Id } from "../_generated/dataModel";

// Basic CRUD functions for users table
export async function getUser(ctx: QueryCtx | MutationCtx, id: Id<"users">) {
  return await ctx.db.get(id);
}

export async function getUserByEmail(ctx: QueryCtx | MutationCtx, email: string) {
  return await ctx.db
    .query("users")
    .withIndex("by_email", (q) => q.eq("email", email))
    .first();
}

export async function createUser(
  ctx: MutationCtx,
  userData: {
    email: string;
    name: string;
  }
) {
  const now = Date.now();
  return await ctx.db.insert("users", {
    ...userData,
    createdAt: now,
    updatedAt: now,
  });
}

export async function updateUser(
  ctx: MutationCtx,
  id: Id<"users">,
  updates: {
    name?: string;
    email?: string;
  }
) {
  return await ctx.db.patch(id, {
    ...updates,
    updatedAt: Date.now(),
  });
}

export async function deleteUser(ctx: MutationCtx, id: Id<"users">) {
  return await ctx.db.delete(id);
}