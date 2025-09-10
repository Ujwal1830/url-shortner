import { and, eq } from "drizzle-orm";
import db from "../db/index.js";
import { urlsTable } from "../models/url.model.js";

export async function createUrl(shortUrl, longUrl, userId) {
    const [result] = await db.insert(urlsTable).values({
        shortUrl,
        longUrl,
        userId,
    }).returning({ id: urlsTable.id, shortUrl: urlsTable.shortUrl, longUrl: urlsTable.longUrl })

    return result;
}

export async function getUrlByShortUrl(shortUrl) {
    const [result] = await db.select({
        longUrl: urlsTable.longUrl
    }).from(urlsTable)
        .where(eq(urlsTable.shortUrl, shortUrl));

    return result;
}

export async function getUrlsByUserId(userId) {
    const result = await db.select().from(urlsTable)
        .where(eq(urlsTable.userId, userId));

    return result;
}

export async function deleteUrlByIdAndUserId(urlId, userId) {
    const [result] = await db.delete(urlsTable).where(and(
        eq(urlsTable.id, urlId),
        eq(urlsTable.userId, userId)
    )).returning();
    return result;
}