import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.words.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const search = req.query.search as string | undefined;
    const words = await storage.getWords(category, search);
    res.json(words);
  });

  app.post(api.progress.update.path, async (req, res) => {
    const input = api.progress.update.input.parse(req.body);
    const result = await storage.updateProgress(input);
    res.status(201).json(result);
  });

  app.get(api.progress.get.path, async (req, res) => {
    const result = await storage.getProgress();
    res.json(result);
  });

  return httpServer;
}
