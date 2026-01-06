import { Link } from "wouter";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen pt-16 md:pt-24 pb-12 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-background to-secondary/20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
          Start Your Journey
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Master <span className="text-primary font-chinese-display">中文</span> with <span className="text-primary">PolyLabs</span>.
        </h1>
        <p className="text-xl text-muted-foreground">
          Immersive flashcards and a comprehensive dictionary designed to help you conquer HSK levels with ease.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        <Link href="/learn" className="group">
          <motion.div 
            whileHover={{ y: -5 }}
            className="h-full bg-white rounded-3xl p-8 md:p-12 shadow-lg shadow-primary/5 border border-border hover:shadow-xl hover:shadow-primary/10 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110" />
            
            <div className="relative z-10 flex flex-col h-full items-start">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7" />
              </div>
              <h2 className="text-3xl font-bold mb-3 group-hover:text-primary transition-colors">Learn Mandarin</h2>
              <p className="text-muted-foreground mb-8 flex-1">
                Start your daily practice with our spaced-repetition flashcard system.
              </p>
              <div className="flex items-center text-primary font-semibold">
                Start practicing <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        </Link>

        <Link href="/dictionary" className="group">
          <motion.div 
            whileHover={{ y: -5 }}
            className="h-full bg-white rounded-3xl p-8 md:p-12 shadow-lg shadow-teal-500/5 border border-border hover:shadow-xl hover:shadow-teal-500/10 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110" />
            
            <div className="relative z-10 flex flex-col h-full items-start">
              <div className="w-14 h-14 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7" />
              </div>
              <h2 className="text-3xl font-bold mb-3 group-hover:text-teal-600 transition-colors">Dictionary</h2>
              <p className="text-muted-foreground mb-8 flex-1">
                Explore thousands of words with detailed HSK levels and meanings.
              </p>
              <div className="flex items-center text-teal-600 font-semibold">
                Search words <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        </Link>
      </div>
    </div>
  );
}
