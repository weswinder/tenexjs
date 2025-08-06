import { query, mutation } from "../_generated/server";
import { v } from "convex/values";
import * as userModel from "../models/users";
import * as userService from "../services/users";

// Public API endpoints
export const getUser = query({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await userModel.getUser(ctx, args.id);
  },
});

export const getUserByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    return await userModel.getUserByEmail(ctx, args.email);
  },
});

export const createUser = mutation({
  args: {
    email: v.string(),
    name: v.string(),
  },
  handler: async (ctx, args) => {
    return await userService.validateAndCreateUser(ctx, args);
  },
});

export const updateProfile = mutation({
  args: {
    id: v.id("users"),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    return await userService.updateUserProfile(ctx, id, updates);
  },
});

export const deleteUser = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await userModel.deleteUser(ctx, args.id);
  },
});