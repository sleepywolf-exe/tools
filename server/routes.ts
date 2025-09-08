import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { conversionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all converter categories
  app.get("/api/categories", async (_req, res) => {
    try {
      const categories = await storage.getConverterCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Get specific converter category
  app.get("/api/categories/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const category = await storage.getConverterCategory(id);
      
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  // Save a conversion (for history/analytics)
  app.post("/api/conversions", async (req, res) => {
    try {
      const conversionData = conversionSchema.omit({ 
        id: true, 
        createdAt: true 
      }).parse(req.body);
      
      const conversion = await storage.saveConversion(conversionData);
      res.json(conversion);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid conversion data",
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to save conversion" });
    }
  });

  // Get conversion by ID
  app.get("/api/conversions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const conversion = await storage.getConversion(id);
      
      if (!conversion) {
        return res.status(404).json({ message: "Conversion not found" });
      }
      
      res.json(conversion);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch conversion" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
