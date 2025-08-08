import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const store = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    fullName: v.optional(v.string()),
    avatarUrl: v.string(),
    clerkId: v.string(),
    displayName: v.optional(v.string()),
    globalContext: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (existingUser) {
      // Update existing user with any new data
      await ctx.db.patch(existingUser._id, {
        email: args.email,
        name: args.name,
        fullName: args.fullName || existingUser.fullName,
        avatarUrl: args.avatarUrl,
        displayName: args.displayName || existingUser.displayName,
        globalContext: args.globalContext || existingUser.globalContext,
      });
      return existingUser._id;
    }

    // Create new user
    const userId = await ctx.db.insert("users", {
      email: args.email,
      name: args.name,
      fullName: args.fullName || args.name,
      avatarUrl: args.avatarUrl,
      clerkId: args.clerkId,
      displayName: args.displayName || args.name,
      wishToLearn: [],
      globalContext: args.globalContext || "",
    });
    
    return userId;
  },
});

export const updateProfile = mutation({
  args: {
    clerkId: v.string(),
    fullName: v.optional(v.string()),
    displayName: v.optional(v.string()),
    wishToLearn: v.optional(v.array(v.string())),
    avatarUrl: v.optional(v.string()),
    globalContext: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { clerkId, ...updateData } = args;
    
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", clerkId))
      .first();

    if (!existingUser) {
      throw new Error("User not found");
    }

    await ctx.db.patch(existingUser._id, updateData);
    return existingUser._id;
  },
});

export const checkUser = query({
  args: { clerkId: v.string() },
  async handler(ctx, args) {
    return await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("users").collect();
  },
});

export const getUserIdByClerkId = query({
  args: { clerkId: v.string() },
  async handler(ctx, args) {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();
    return user?._id;
  },
});

export const getUserByClerkId = query({
  args: { clerkId: v.string() },
  async handler(ctx, args) {
    return await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();
  },
});

export const getPersonalInfo = query({
  args: {},
  handler: async (ctx) => {
    const personalInfo = await ctx.db
      .query("users")
      .collect();
    return personalInfo;
  },
});

export const getCurrentUser = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    
    if (!identity) {
      return null;
    }

    // Get the clerk user ID from the identity subject
    const clerkId = identity.subject;
    
    console.log('Debug - identity:', identity);
    console.log('Debug - clerkId from subject:', clerkId);
    
    // Try to find user by clerk ID
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", clerkId))
      .first();
      
    console.log('Debug - found user:', user);
    
    return user;
  },
});

export const getUserById = query({
  args: { userId: v.id("users") },
  async handler(ctx, args) {
    return await ctx.db.get(args.userId);
  },
});

// Helper function to sync user data from Clerk
export const syncUserFromClerk = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    fullName: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    globalContext: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    const userData = {
      email: args.email,
      name: args.name || args.email.split('@')[0],
      fullName: args.fullName || args.name || args.email.split('@')[0],
      displayName: args.name || args.email.split('@')[0],
      avatarUrl: args.avatarUrl || '/avatar/vishav.png',
      globalContext: args.globalContext || (existingUser ? existingUser.globalContext : ""),
    };

    if (existingUser) {
      // Update existing user
      await ctx.db.patch(existingUser._id, userData);
      return existingUser._id;
    } else {
      // Create new user
      const newUserId = await ctx.db.insert("users", {
        ...userData,
        clerkId: args.clerkId,
        wishToLearn: [],
        globalContext: args.globalContext || "",
      });
      return newUserId;
    }
  },
});

export const generateUploadUrl = mutation(async (ctx) => {
  return await ctx.storage.generateUploadUrl();
});

export const updateProfilePicture = mutation({
  args: {
    clerkId: v.string(),
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (!existingUser) {
      throw new Error("User not found");
    }

    // Generate the URL for the uploaded image
    const avatarUrl = await ctx.storage.getUrl(args.storageId);
    
    if (!avatarUrl) {
      throw new Error("Failed to get avatar URL");
    }

    await ctx.db.patch(existingUser._id, {
      avatarUrl: avatarUrl,
    });

    return { success: true, avatarUrl };
  },
});

export const getProfilePictureUrl = query({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});

// Global Memory Management
export const updateGlobalMemory = mutation({
  args: {
    personality: v.array(v.string()),
    workStyle: v.array(v.string()),
    interests: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) throw new Error("Not authenticated");
    
    const dbUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", user.subject))
      .first();
    
    if (!dbUser) throw new Error("User not found");
    
    const now = Date.now();
    
    await ctx.db.patch(dbUser._id, {
      globalMemory: {
        personality: args.personality,
        workStyle: args.workStyle,
        interests: args.interests,
        lastUpdated: now,
      },
    });
  },
});

export const getGlobalMemory = query({
  args: {},
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) return null;
    
    const dbUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", user.subject))
      .first();
    
    if (!dbUser) return null;
    
    return dbUser.globalMemory || {
      personality: [],
      workStyle: [],
      interests: [],
      lastUpdated: 0,
    };
  },
});

