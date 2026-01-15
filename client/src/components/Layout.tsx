import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { 
  LayoutDashboard, 
  Briefcase, 
  User, 
  LogOut, 
  Menu,
  TrendingUp,
  Globe,
  Github,
  Twitter,
  Linkedin,
  Mail,
  ExternalLink
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout, user } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Marketplace", href: "/marketplace", icon: Briefcase },
    { label: "Profile", href: "/profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 flex-col bg-card border-r border-border h-screen sticky top-0 z-30">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary via-green-500 to-green-600 flex items-center justify-center text-white shadow-xl shadow-green-500/20 group-hover:shadow-green-500/30 transition-all duration-300 group-hover:scale-105">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-display font-black text-2xl tracking-tighter leading-none">Do2Grow</h1>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">Empower Impact</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto mt-2">
          <p className="px-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Main Menu</p>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div 
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 cursor-pointer group",
                  location === item.href 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-transform duration-200",
                  location === item.href ? "scale-110" : "group-hover:scale-110"
                )} />
                {item.label}
              </div>
            </Link>
          ))}
        </nav>

        <div className="mt-auto p-4 border-t border-border/50 bg-muted/20">
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm mb-4">
             <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold border border-secondary/20">
                {user?.firstName?.charAt(0) || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">{user?.firstName} {user?.lastName}</p>
                <p className="text-[11px] text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              className="w-full justify-start gap-2 h-9 rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10 hover:border-destructive/20 transition-all active-elevate-2"
              onClick={() => logout()}
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
          <div className="flex justify-center gap-4 text-muted-foreground/40 pb-2">
            <Link href="#" className="hover:text-primary transition-colors"><Twitter className="w-4 h-4" /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><Github className="w-4 h-4" /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><Linkedin className="w-4 h-4" /></Link>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-card/80 backdrop-blur-lg border-b border-border sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-secondary to-green-600 flex items-center justify-center text-white shadow-lg">
            <TrendingUp className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Do2Grow</span>
        </Link>
        
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-xl">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[85%] p-0 flex flex-col border-r-0">
            <div className="p-8 border-b border-border/50">
               <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-xl">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="font-display font-bold text-2xl tracking-tight">Do2Grow</h1>
                  <p className="text-[10px] uppercase font-bold text-secondary">Impact Platform</p>
                </div>
              </div>
            </div>
            <nav className="flex-1 p-6 space-y-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <div 
                    onClick={() => setIsMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all cursor-pointer",
                      location === item.href 
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}
                  >
                    <item.icon className="w-6 h-6" />
                    {item.label}
                  </div>
                </Link>
              ))}
            </nav>
            <div className="p-6 border-t border-border/50 space-y-4">
              <div className="flex items-center gap-3 px-2">
                <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold">
                  {user?.firstName?.charAt(0) || "U"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">{user?.firstName} {user?.lastName}</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-12 rounded-2xl text-destructive hover:bg-destructive/5 border-destructive/20"
                onClick={() => logout()}
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6 md:p-10 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
        </div>
        
        {/* Internal Footer for Dashboard/Main content area */}
        <footer className="px-6 md:px-10 lg:px-12 py-8 border-t border-border/50 bg-muted/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-secondary" />
                <span className="font-display font-bold text-sm">Do2Grow Platform</span>
              </div>
              <p className="text-xs text-muted-foreground">Empowering youth through verified reputation.</p>
            </div>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy</Link>
              <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms</Link>
              <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Support</Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
