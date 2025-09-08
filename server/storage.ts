import { type Conversion, type ConverterCategory } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getConversion(id: string): Promise<Conversion | undefined>;
  saveConversion(conversion: Omit<Conversion, 'id' | 'createdAt'>): Promise<Conversion>;
  getConverterCategories(): Promise<ConverterCategory[]>;
  getConverterCategory(id: string): Promise<ConverterCategory | undefined>;
}

export class MemStorage implements IStorage {
  private conversions: Map<string, Conversion>;
  private categories: Map<string, ConverterCategory>;

  constructor() {
    this.conversions = new Map();
    this.categories = new Map();
  }

  async getConversion(id: string): Promise<Conversion | undefined> {
    return this.conversions.get(id);
  }

  async saveConversion(conversionData: Omit<Conversion, 'id' | 'createdAt'>): Promise<Conversion> {
    const id = randomUUID();
    const conversion: Conversion = {
      ...conversionData,
      id,
      createdAt: new Date(),
    };
    this.conversions.set(id, conversion);
    return conversion;
  }

  async getConverterCategories(): Promise<ConverterCategory[]> {
    return Array.from(this.categories.values());
  }

  async getConverterCategory(id: string): Promise<ConverterCategory | undefined> {
    return this.categories.get(id);
  }
}

export const storage = new MemStorage();
