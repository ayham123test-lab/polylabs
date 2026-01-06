import { Word, Progress, InsertWord, InsertProgress } from "@shared/schema";
import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";

export interface IStorage {
  getWords(category?: string, search?: string): Promise<Word[]>;
  createWord(word: InsertWord): Promise<Word>;
  updateProgress(p: InsertProgress): Promise<Progress>;
  getProgress(): Promise<Progress[]>;
}

export class MemStorage implements IStorage {
  private words: Word[] = [];
  private progress: Progress[] = [];
  private wordId = 1;
  private progressId = 1;

  constructor() {
    this.seed();
  }

  private seed() {
    const csvPath = path.resolve(process.cwd(), "attached_assets/New-HSK-Combined-Word-List_1767563447337.csv");
    if (fs.existsSync(csvPath)) {
      const content = fs.readFileSync(csvPath, "utf-8");
      const records = parse(content, { columns: true, skip_empty_lines: true });
      for (const record of records) {
        this.words.push({
          id: this.wordId++,
          chinese: record.Chinese,
          pinyin: record.Pingyin,
          english: record.English,
          category: `HSK ${record.Level}`,
          hskLevel: parseInt(record.Level),
        });
      }
    }
  }

  async getWords(category?: string, search?: string): Promise<Word[]> {
    let filtered = [...this.words];
    if (category) {
      filtered = filtered.filter(w => w.category === category);
    }
    if (search) {
      const lower = search.toLowerCase();
      filtered = filtered.filter(w => 
        w.chinese.includes(search) || 
        w.pinyin.toLowerCase().includes(lower) || 
        w.english.toLowerCase().includes(lower)
      );
    }
    return filtered;
  }

  async createWord(insertWord: InsertWord): Promise<Word> {
    const word: Word = { id: this.wordId++, ...insertWord };
    this.words.push(word);
    return word;
  }

  async updateProgress(p: InsertProgress): Promise<Progress> {
    const entry: Progress = { id: this.progressId++, ...p, lastReviewed: new Date() };
    this.progress.push(entry);
    return entry;
  }

  async getProgress(): Promise<Progress[]> {
    return [...this.progress];
  }
}

export const storage = new MemStorage();
