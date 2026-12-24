// PATH: convex/sync.ts
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { assertServer } from "./serverAuth";

// Récupère le timestamp de la dernière synchro pour une clé donnée
export const getLastSync = query({
  args: { secret: v.string(), key: v.string() },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    const row = await ctx.db
      .query("syncState")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .first();
    return row?.lastSync ?? 0;
  },
});

// Met à jour le timestamp de la dernière synchro
export const setLastSync = mutation({
  args: { secret: v.string(), key: v.string(), lastSync: v.number() },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    const row = await ctx.db
      .query("syncState")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .first();
    if (row) {
      await ctx.db.patch(row._id, {
        lastSync: args.lastSync,
        updatedAt: Date.now(),
      });
    } else {
      await ctx.db.insert("syncState", {
        key: args.key,
        lastSync: args.lastSync,
        updatedAt: Date.now(),
      });
    }
  },
});
