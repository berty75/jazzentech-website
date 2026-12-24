import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { assertServer } from "./serverAuth";

// Liste tous les clients
export const listClients = query({
  args: { secret: v.string() },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    return await ctx.db
      .query("clients")
      .withIndex("by_email")
      .collect();
  },
});

// Import batch depuis CSV Billetweb
export const importClients = mutation({
  args: {
    secret: v.string(),
    clients: v.array(v.object({
      firstName: v.string(),
      lastName: v.string(),
      email: v.string(),
      phone: v.optional(v.string()),
      editions: v.array(v.string()),
      ticketCount: v.optional(v.number()),
    })),
  },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    let imported = 0;
    let updated = 0;

    for (const client of args.clients) {
      const existing = await ctx.db
        .query("clients")
        .withIndex("by_email", (q) => q.eq("email", client.email))
        .first();

      if (existing) {
        // Met à jour les éditions sans doublon
        const editions = [...new Set([...existing.editions, ...client.editions])];

        // Le nombre de billets vient de la synchro (déjà agrégé par email).
        // On prend la valeur la plus élevée : une synchro partielle ne doit pas
        // faire régresser un compteur déjà correct.
        const ticketCount = Math.max(existing.ticketCount ?? 0, client.ticketCount ?? 0);

        await ctx.db.patch(existing._id, {
          editions,
          ticketCount,
          // On complète les champs restés vides (ex. nom absent d'un ancien import)
          ...(!existing.firstName && client.firstName ? { firstName: client.firstName } : {}),
          ...(!existing.lastName && client.lastName ? { lastName: client.lastName } : {}),
          ...(!existing.phone && client.phone ? { phone: client.phone } : {}),
        });
        updated++;
      } else {
        await ctx.db.insert("clients", {
          ...client,
          source: "billetweb",
          unsubscribed: false,
          createdAt: Date.now(),
        });
        imported++;
      }
    }

    return { imported, updated };
  },
});

// Désabonnement
export const unsubscribeClient = mutation({
  args: { secret: v.string(), email: v.string() },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    const client = await ctx.db
      .query("clients")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
    if (client) {
      await ctx.db.patch(client._id, { unsubscribed: true });
    }
  },
});

// Stats clients
export const getClientStats = query({
  args: { secret: v.string() },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    const clients = await ctx.db.query("clients").collect();
    const active = clients.filter((c) => !c.unsubscribed);
    return {
      total: clients.length,
      active: active.length,
      unsubscribed: clients.length - active.length,
      batches: Math.ceil(active.length / 300),
    };
  },
});
// Marque une liste d'emails comme "contactés maintenant" et enregistre la
// campagne. Appelé par /api/newsletter après un envoi réussi.
// C'est ce qui permet de savoir, le lendemain, qui a déjà reçu quoi.
export const recordCampaignSent = mutation({
  args: {
    secret: v.string(),
    subject: v.string(),
    body: v.string(),
    sentBy: v.string(),
    emails: v.array(v.string()),   // uniquement les envois RÉUSSIS
  },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    const now = Date.now();

    // 1. Horodater chaque contact réellement touché.
    let marked = 0;
    for (const email of args.emails) {
      const client = await ctx.db
        .query("clients")
        .withIndex("by_email", (q) => q.eq("email", email))
        .first();
      if (client) {
        await ctx.db.patch(client._id, { lastEmailSentAt: now });
        marked++;
      }
    }

    // 2. Garder une trace de la campagne elle-même.
    await ctx.db.insert("emailCampaigns", {
      subject: args.subject,
      body: args.body,
      sentBy: args.sentBy,
      recipientCount: args.emails.length,
      batchCount: Math.ceil(args.emails.length / 300),
      status: "sent",
      sentAt: now,
      createdAt: now,
    });

    return { marked };
  },
});

// Historique des campagnes, de la plus récente à la plus ancienne.
export const listCampaigns = query({
  args: { secret: v.string() },
  handler: async (ctx, args) => {
    assertServer(args.secret);
    const all = await ctx.db.query("emailCampaigns").collect();
    return all.sort((a, b) => (b.sentAt ?? b.createdAt) - (a.sentAt ?? a.createdAt));
  },
});
