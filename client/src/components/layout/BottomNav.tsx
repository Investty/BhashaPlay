import { Link, useLocation } from "wouter";
import { Home, Grid, BookOpen, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Vocab", href: "/vocab", icon: BookOpen },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-t border-border/50 pb-safe">
      <nav className="flex justify-around items-center p-3 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.href || (location.startsWith(item.href) && item.href !== "/");
          return (
            <Link 
              key={item.name} 
              href={item.href}
              data-testid={`nav-${item.name.toLowerCase()}`}
              className={cn(
                "flex flex-col items-center justify-center w-16 h-12 rounded-2xl transition-all duration-300",
                isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-xl transition-colors duration-300",
                isActive ? "bg-primary/10" : "bg-transparent"
              )}>
                <item.icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={cn(
                "text-[10px] mt-1 font-bold transition-all",
                isActive ? "opacity-100" : "opacity-0 h-0 mt-0"
              )}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}