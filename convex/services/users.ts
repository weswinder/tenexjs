import { QueryCtx, MutationCtx } from "../_generated/server";
import { Id } from "../_generated/dataModel";
import * as userModel from "../models/users";

// Business logic layer for user operations
export async function validateAndCreateUser(
  ctx: MutationCtx,
  userData: {
    email: string;
    name: string;
  }
) {
  // Check if user already exists
  const existingUser = await userModel.getUserByEmail(ctx, userData.email);
  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(userData.email)) {
    throw new Error("Invalid email format");
  }

  // Validate name
  if (!userData.name || userData.name.trim().length < 1) {
    throw new Error("Name is required");
  }

  return await userModel.createUser(ctx, userData);
}

export async function updateUserProfile(
  ctx: MutationCtx,
  userId: Id<"users">,
  updates: {
    name?: string;
    email?: string;
  }
) {
  // Check if user exists
  const user = await userModel.getUser(ctx, userId);
  if (!user) {
    throw new Error("User not found");
  }

  // Validate email if provided
  if (updates.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(updates.email)) {
      throw new Error("Invalid email format");
    }

    // Check if email is already taken by another user
    const existingUser = await userModel.getUserByEmail(ctx, updates.email);
    if (existingUser && existingUser._id !== userId) {
      throw new Error("Email already taken by another user");
    }
  }

  // Validate name if provided
  if (updates.name && updates.name.trim().length < 1) {
    throw new Error("Name cannot be empty");
  }

  return await userModel.updateUser(ctx, userId, updates);
}