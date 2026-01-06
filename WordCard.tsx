import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Word } from "@shared/schema";

interface WordCardProps {
  word: Word;
  revealed: boolean;
  onReveal?: () => void;
  className?: string;
}

export function WordCard({ word, revealed, onReveal, className }: WordCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative w-full max-w-md aspect-[3/4] bg-white rounded-3xl shadow-xl border border-border/50 flex flex-col items-center justify-center p-8 text-center cursor-pointer overflow-hidden",
        className
      )}
      onClick={onReveal}
    >
      {/* Decorative background pattern */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary opacity-50" />
      <div className="absolute bottom-0 right-0 p-6 opacity-5 pointer-events-none">
        <span className="text-9xl font-serif">文</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full z-10">
        <div className="mb-8">
          <span className="text-sm font-bold tracking-wider text-muted-foreground uppercase bg-muted/50 px-3 py-1 rounded-full">
            HSK {word.hskLevel}
          </span>
        </div>

        <h2 className="font-chinese-body text-[8rem] md:text-[10rem] leading-none text-foreground drop-shadow-sm select-none">
          {word.chinese}
        </h2>

        <div className="mt-8 h-32 flex flex-col items-center justify-center transition-all duration-500">
          {revealed ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <p className="text-3xl font-medium text-primary font-sans">{word.pinyin}</p>
              <p className="text-xl text-muted-foreground font-medium">{word.english}</p>
            </motion.div>
          ) : (
            <p className="text-sm text-muted-foreground animate-pulse">Tap to reveal meaning</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
