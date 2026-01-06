import { Link, useLocation } from "wouter";
import { BookOpen, GraduationCap, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: LayoutGrid },
    { href: "/learn", label: "Flashcards", icon: GraduationCap },
    { href: "/dictionary", label: "Dictionary", icon: BookOpen },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:top-0 md:bottom-auto z-50 bg-white/80 backdrop-blur-md border-t md:border-b md:border-t-0 border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-chinese-display text-xl">
            中
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">Mandarin Master</span>
        </div>

        <div className="flex w-full md:w-auto justify-around md:justify-end md:gap-8">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 md:gap-2 p-2 rounded-lg transition-colors duration-200",
                  isActive 
                    ? "text-primary font-medium bg-primary/5" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-2")} />
                <span className="text-xs md:text-sm">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
