import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const words = pgTable("words", {
  id: serial("id").primaryKey(),
  chinese: text("chinese").notNull(),
  pinyin: text("pinyin").notNull(),
  english: text("english").notNull(),
  category: text("category").notNull(), // "HSK 1", "HSK 2", etc.
  hskLevel: integer("hsk_level").notNull().default(1),
});

export const progress = pgTable("progress", {
  id: serial("id").primaryKey(),
  wordId: integer("word_id").notNull(),
  status: text("status").notNull(), // "bad", "good"
  lastReviewed: timestamp("last_reviewed").defaultNow(),
});

export const insertWordSchema = createInsertSchema(words).omit({ id: true });
export const insertProgressSchema = createInsertSchema(progress).omit({ id: true, lastReviewed: true });

export type Word = typeof words.$inferSelect;
export type InsertWord = z.infer<typeof insertWordSchema>;
export type Progress = typeof progress.$inferSelect;
export type InsertProgress = z.infer<typeof insertProgressSchema>;
