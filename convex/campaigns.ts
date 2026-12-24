import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { assertServer } from "./serverAuth";

// Créer une campagne email
export const createCampaign = mutation({
  args: {
    secret: v.string(),
    subject: v.string(),
    body: v.string(),
    sentBy: v.string(),
    recipientCount: v.number(),
  },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    const { secret: _secret, ...data } = args;
    return await ctx.db.insert("emailCampaigns", {
      ...data,
      batchCount: Math.ceil(args.recipientCount / 300),
      status: "draft",
      createdAt: Date.now(),
    });
  },
});

// Marquer comme envoyée
export const markCampaignSent = mutation({
  args: {
    secret: v.string(),
    campaignId: v.id("emailCampaigns"),
    brevoMessageId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    await ctx.db.patch(args.campaignId, {
      status: "sent",
      brevoMessageId: args.brevoMessageId,
      sentAt: Date.now(),
    });
  },
});

// Liste toutes les campagnes
export const listCampaigns = query({
  args: { secret: v.string() },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    return await ctx.db
      .query("emailCampaigns")
      .order("desc")
      .collect();
  },
});