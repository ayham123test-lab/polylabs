import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useWords } from "@/hooks/use-words";
import { WordCard } from "@/components/WordCard";
import { Loader2, AlertCircle, ChevronLeft } from "lucide-react";
import type { Word, Progress, InsertProgress } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";

const SETS = ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6"];

export default function Learn({ params }: { params?: { set?: string } }) {
  const selectedSet = params?.set ? decodeURIComponent(params.set) : null;
  
  if (selectedSet) {
    return <FlashcardSession set={selectedSet} />;
  }

  return <SetSelection />;
}

function SetSelection() {
  const { data: words } = useWords();
  
  const getCount = (set: string) => {
    if (!words) return 0;
    return words.filter(w => w.category === set).length;
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-4">PolyLabs Decks</h1>
          <p className="text-muted-foreground text-lg">Select a word set to begin your practice session.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SETS.map((set, index) => (
            <Link key={set} href={`/learn/${encodeURIComponent(set)}`}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-4xl font-chinese-display text-primary/20 group-hover:text-primary/40 transition-colors">
                    {index + 1}
                  </span>
                  <div className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-wider">
                    {getCount(set)} Cards
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{set}</h3>
                <p className="text-sm text-muted-foreground">Master words from {set} word list.</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function FlashcardSession({ set }: { set: string }) {
  const { data: words, isLoading } = useWords(set);
  const [queue, setQueue] = useState<Word[]>([]);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [masteredCount, setMasteredCount] = useState(0);

  if (words && !sessionStarted) {
    const savedDone = JSON.parse(localStorage.getItem(`done-${set}`) || "[]");
    const remainingWords = words.filter(w => !savedDone.includes(w.id));
    setQueue([...remainingWords].sort(() => Math.random() - 0.5));
    setMasteredCount(savedDone.length);
    setSessionStarted(true);
  }

  const currentWord = queue[0];

  const handleNext = (status: "bad" | "okay" | "good") => {
    const nextQueue = [...queue];
    const [card] = nextQueue.splice(0, 1);
    
    if (status === "good") {
      const savedDone = JSON.parse(localStorage.getItem(`done-${set}`) || "[]");
      const newDone = [...savedDone, card.id];
      localStorage.setItem(`done-${set}`, JSON.stringify(newDone));
      setMasteredCount(newDone.length);
    } else {
      let offset = status === "bad" ? 3 : 10;
      let insertIndex = offset;
      if (insertIndex >= nextQueue.length) {
        insertIndex = nextQueue.length;
      }
      nextQueue.splice(insertIndex, 0, card);
    }
    
    setQueue(nextQueue);
    setRevealed(false);
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (queue.length === 0 && sessionStarted) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-3xl font-bold mb-4">Set Complete! 🎉</h2>
        <p className="text-muted-foreground mb-8 text-lg">You've mastered all words in this level.</p>
        <div className="flex gap-4">
          <Button onClick={() => {
            localStorage.removeItem(`done-${set}`);
            window.location.reload();
          }} variant="outline">Reset Progress</Button>
          <Link href="/learn">
            <Button>Back to Decks</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalWords = words?.length || 1;
  const progressValue = (masteredCount / totalWords) * 100;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 flex flex-col items-center bg-background relative">
      <div className="w-full max-w-4xl flex flex-col gap-4 mb-8">
        <div className="flex items-center justify-between">
          <Link href="/learn" className="text-muted-foreground hover:text-foreground flex items-center transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back
          </Link>
          <div className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
            {queue.length} cards remaining
          </div>
        </div>
        <div className="w-full h-3 bg-secondary rounded-full overflow-hidden shadow-inner">
          <motion.div 
            className="h-full bg-primary"
            initial={false}
            animate={{ width: `${progressValue}%` }}
            transition={{ type: "spring", stiffness: 100 }}
          />
        </div>
        <div className="text-right text-xs font-bold text-muted-foreground uppercase tracking-widest">
          {Math.round(progressValue)}% Mastered
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center w-full items-center max-w-md">
        <WordCard 
          word={currentWord} 
          revealed={revealed} 
          onReveal={() => setRevealed(true)} 
        />
        
        <div className="mt-8 grid grid-cols-3 gap-4 w-full">
          <button
            onClick={() => handleNext("bad")}
            disabled={!revealed}
            className="flex flex-col items-center p-4 rounded-2xl bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all border-2 border-transparent active:scale-95 shadow-sm"
          >
            <span className="font-bold text-lg">Bad</span>
            <span className="text-[10px] uppercase font-bold opacity-60">Soon</span>
          </button>

          <button
            onClick={() => handleNext("okay")}
            disabled={!revealed}
            className="flex flex-col items-center p-4 rounded-2xl bg-orange-50 text-orange-600 hover:bg-orange-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all border-2 border-transparent active:scale-95 shadow-sm"
          >
            <span className="font-bold text-lg">Okay</span>
            <span className="text-[10px] uppercase font-bold opacity-60">Later</span>
          </button>

          <button
            onClick={() => handleNext("good")}
            disabled={!revealed}
            className="flex flex-col items-center p-4 rounded-2xl bg-green-50 text-green-600 hover:bg-green-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all border-2 border-transparent active:scale-95 shadow-sm"
          >
            <span className="font-bold text-lg">Good</span>
            <span className="text-[10px] uppercase font-bold opacity-60">Mastered</span>
          </button>
        </div>
      </div>
    </div>
  );
}
