import { useState } from "react";
import { useWords } from "@/hooks/use-words";
import { Search, Loader2, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import type { Word } from "@shared/schema";
import { cn } from "@/lib/utils";

export default function Dictionary() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: words, isLoading } = useWords(undefined, searchTerm);
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  return (
    <div className="min-h-screen pt-20 pb-4 h-screen flex flex-col bg-background overflow-hidden">
      <div className="px-6 mb-6 shrink-0 max-w-7xl mx-auto w-full">
        <h1 className="text-3xl font-bold mb-6">PolyLabs Dictionary</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input 
            className="pl-12 py-6 text-lg rounded-2xl bg-white border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-sm"
            placeholder="Search in English, Chinese, or Pinyin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-6 px-4 md:px-6 pb-20 md:pb-6 max-w-7xl mx-auto w-full">
        {/* Results List - Left Side */}
        <div className="w-full md:w-5/12 lg:w-4/12 bg-white rounded-3xl border border-border shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border bg-muted/30">
            <span className="text-sm font-medium text-muted-foreground">
              {words?.length || 0} Results found
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
            {isLoading ? (
              <div className="flex justify-center p-8">
                <Loader2 className="animate-spin text-primary" />
              </div>
            ) : words?.map((word) => (
              <motion.div
                key={word.id}
                layoutId={`word-${word.id}`}
                onClick={() => setSelectedWord(word)}
                className={cn(
                  "p-4 rounded-xl cursor-pointer transition-all hover:bg-muted/50 flex items-center justify-between group",
                  selectedWord?.id === word.id ? "bg-primary/5 ring-1 ring-primary/20" : ""
                )}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/30 flex items-center justify-center text-xs font-bold text-secondary-foreground">
                    HSK{word.hskLevel}
                  </div>
                  <div>
                    <div className="font-chinese-body text-xl leading-none mb-1">{word.chinese}</div>
                    <div className="text-sm text-muted-foreground font-medium">{word.pinyin}</div>
                  </div>
                </div>
                <div className="text-sm text-right max-w-[40%] truncate text-muted-foreground group-hover:text-foreground transition-colors">
                  {word.english}
                </div>
              </motion.div>
            ))}

            {words?.length === 0 && (
              <div className="text-center p-8 text-muted-foreground">
                No words found matching "{searchTerm}"
              </div>
            )}
          </div>
        </div>

        {/* Detail View - Right Side */}
        <div className="hidden md:flex flex-1 bg-white rounded-3xl border border-border shadow-lg p-4 items-center justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            {selectedWord ? (
              <motion.div
                key={selectedWord.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full h-full flex flex-col items-center text-center z-10 p-4"
              >
                <span className="shrink-0 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-bold tracking-wider mb-4">
                  HSK Level {selectedWord.hskLevel}
                </span>

                <div className="flex-1 min-h-0 w-full overflow-y-auto custom-scrollbar px-2 flex flex-col items-center">
                  <h2 className="font-chinese-display text-[6rem] lg:text-[10rem] leading-tight mb-4 text-foreground break-all w-full">
                    {selectedWord.chinese}
                  </h2>

                  <div className="text-3xl lg:text-4xl font-medium text-primary break-all w-full mb-4">
                    {selectedWord.pinyin}
                  </div>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl shrink-0 mb-4">
                     <div className="p-4 rounded-xl bg-muted/30">
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Meaning</div>
                        <div className="text-xl font-medium text-muted-foreground font-serif italic">{selectedWord.english}</div>
                     </div>
                     <div className="p-4 rounded-xl bg-muted/30">
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Category</div>
                        <div className="font-semibold">{selectedWord.category}</div>
                     </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="text-center text-muted-foreground">
                <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p className="text-xl">Select a word to view details</p>
              </div>
            )}
          </AnimatePresence>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-tr-full pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
