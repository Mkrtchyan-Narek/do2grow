import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  Globe,
  Github,
  Twitter,
  Linkedin,
  Mail,
  Zap,
  Star,
  ChevronRight
} from "lucide-react";

export default function Landing() {
  const { user } = useAuth();

  const footerLinks = {
    platform: [
      { label: "Marketplace", href: "/marketplace" },
      { label: "Reputation System", href: "#" },
      { label: "Organization Portal", href: "#" },
      { label: "Task Guidelines", href: "#" },
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "Partners", href: "#" },
      { label: "Success Stories", href: "#" },
      { label: "Careers", href: "#" },
    ],
    resources: [
      { label: "Help Center", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Contact", href: "#" },
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground overflow-x-hidden">
      {/* Enhanced Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="absolute inset-0 bg-white/80 backdrop-blur-md border-b border-border/40 shadow-sm" />
        <nav className="relative px-6 py-4 flex justify-between items-center max-w-7xl mx-auto w-full">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary via-green-500 to-green-600 flex items-center justify-center text-white shadow-lg shadow-green-500/20 group-hover:scale-105 transition-transform duration-300">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-2xl tracking-tighter leading-none">Do2Grow</span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-secondary">Verified Impact</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">How it Works</Link>
            <Link href="#impact" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">Our Impact</Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <Link href="/dashboard">
                <Button className="rounded-full px-6 shadow-lg shadow-primary/20 transition-all hover:scale-105 font-bold">
                  Dashboard
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <a href="/api/login" className="hidden sm:block text-sm font-bold text-muted-foreground hover:text-primary transition-colors px-4">
                  Log In
                </a>
                <a href="/api/login">
                  <Button className="rounded-full px-6 shadow-xl shadow-primary/20 hover:scale-105 transition-all font-bold group">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 px-6">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-secondary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-70" />
          <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 opacity-70" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-in slide-in-from-bottom-8 duration-700 fade-in">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-border/80 shadow-md text-sm font-bold text-primary">
              <span className="flex h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)] animate-pulse" />
              Empowering 10,000+ Youth Globally
            </div>
            
            <h1 className="font-display font-black text-6xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tighter text-primary">
              Experience <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-green-500 to-green-400">Verified.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl font-medium">
              Complete impactful tasks, earn reputation tokens, and build a world-class portfolio that employers actually trust.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <a href={user ? "/dashboard" : "/api/login"}>
                <Button size="lg" className="h-16 px-10 text-lg rounded-2xl bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/25 transition-all hover:scale-105 active:scale-95 font-black group">
                  Start Your Journey
                  <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <Button variant="outline" size="lg" className="h-16 px-10 text-lg rounded-2xl border-2 hover:bg-muted/50 font-bold transition-all shadow-lg shadow-black/5">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-border/40">
              <div>
                <p className="text-3xl font-black text-primary">2.5k+</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Tasks Done</p>
              </div>
              <div className="w-px h-10 bg-border/40" />
              <div>
                <p className="text-3xl font-black text-primary">500+</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Trust Tokens</p>
              </div>
              <div className="w-px h-10 bg-border/40" />
              <div>
                <p className="text-3xl font-black text-primary">150+</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Partners</p>
              </div>
            </div>
          </div>

          <div className="relative lg:h-[650px] animate-in slide-in-from-right-12 duration-1000 fade-in hidden lg:block">
             <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent rounded-[60px] blur-3xl opacity-30" />
             
             {/* Dynamic Card Composition */}
             <div className="absolute top-0 right-0 w-[90%] h-[90%] bg-white rounded-[48px] border border-border shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] p-10 rotate-[-4deg] hover:rotate-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] z-10 group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                
                <div className="flex items-center justify-between mb-12">
                   <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20 shadow-inner">
                         <ShieldCheck className="w-8 h-8" />
                      </div>
                      <div>
                         <p className="text-sm font-black text-muted-foreground uppercase tracking-widest">Verified Profile</p>
                         <h4 className="text-2xl font-black text-primary">Alex Johnson</h4>
                      </div>
                   </div>
                   <div className="flex -space-x-3">
                      {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200" />)}
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="bg-muted/30 p-6 rounded-3xl border border-border/50">
                      <div className="flex justify-between items-center mb-4">
                        <p className="text-sm font-black uppercase tracking-widest text-muted-foreground">Recent Impact</p>
                        <span className="bg-green-100 text-green-600 text-[10px] font-black px-2 py-0.5 rounded-full">VERIFIED</span>
                      </div>
                      <div className="h-4 w-full bg-gray-200/50 rounded-full mb-3 overflow-hidden">
                        <div className="h-full w-3/4 bg-secondary rounded-full" />
                      </div>
                      <p className="text-sm font-bold">Paper Recycling Program</p>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="bg-primary p-6 rounded-3xl text-white shadow-xl shadow-primary/20">
                         <Zap className="w-6 h-6 mb-4 text-accent" />
                         <p className="text-2xl font-black">450</p>
                         <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Impact Tokens</p>
                      </div>
                      <div className="bg-white border border-border p-6 rounded-3xl">
                         <Star className="w-6 h-6 mb-4 text-yellow-500" />
                         <p className="text-2xl font-black">12</p>
                         <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Trust Badges</p>
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Floating Achievement */}
             <div className="absolute -bottom-8 -left-12 bg-white p-6 rounded-[32px] shadow-2xl border border-border z-20 animate-bounce-subtle">
                <div className="flex items-center gap-4">
                   <div className="bg-accent rounded-2xl p-4 text-white shadow-lg shadow-accent/30">
                      <Users className="w-8 h-8" />
                   </div>
                   <div>
                      <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">New Connection</p>
                      <p className="text-lg font-black text-primary">Skill Match: UX Design</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="py-12 border-y border-border/40 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 font-display font-bold text-xl"><Globe className="w-6 h-6" /> UN Foundation</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl"><ShieldCheck className="w-6 h-6" /> EcoTrust</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl"><Users className="w-6 h-6" /> YouthCorps</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl"><Zap className="w-6 h-6" /> Impact Hub</div>
        </div>
      </div>

      {/* Main Features */}
      <section id="features" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="font-display font-black text-5xl md:text-6xl tracking-tighter mb-6">Designed for <br/><span className="text-secondary">Future Builders.</span></h2>
              <p className="text-xl text-muted-foreground font-medium">The traditional resume is broken. We built a system that values what you actually do, not just what you say.</p>
            </div>
            <Button variant="outline" size="lg" className="rounded-2xl border-2 font-bold group">
              View All Features
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: ShieldCheck,
                title: "Proof of Impact",
                desc: "Every task submission requires verifiable proof, creating a high-trust environment for organizations.",
                color: "bg-secondary/10 text-secondary"
              },
              {
                icon: Zap,
                title: "Skill Simulations",
                desc: "Can't find a local task? Practice with our AI-reviewed skill challenges and earn reputation remotely.",
                color: "bg-accent/10 text-accent"
              },
              {
                icon: Star,
                title: "Utility Tokens",
                desc: "Your tokens aren't just for show. Exchange them for courses, professional tools, and exclusive events.",
                color: "bg-primary/10 text-primary"
              }
            ].map((feature, i) => (
              <div key={i} className="group p-10 rounded-[40px] bg-muted/20 border border-border/50 hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 hover:-translate-y-2">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3", feature.color)}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-display font-black text-2xl mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Enhanced Footer */}
      <footer className="bg-primary text-primary-foreground pt-24 pb-12 relative overflow-hidden">
        {/* Abstract pattern */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.1),transparent_40%)]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
            <div className="col-span-2 space-y-8">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-xl shadow-green-500/20">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <span className="font-display font-black text-3xl tracking-tighter">Do2Grow</span>
              </Link>
              <p className="text-primary-foreground/60 max-w-xs font-medium leading-relaxed">
                The world's first token-based reputation system for young contributors and future leaders.
              </p>
              <div className="flex gap-4">
                {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                  <Link key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10">
                    <Icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-1">
              <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-secondary">Platform</h4>
              <ul className="space-y-4">
                {footerLinks.platform.map(link => (
                  <li key={link.label}><Link href={link.href} className="text-primary-foreground/60 hover:text-white transition-colors text-sm font-medium">{link.label}</Link></li>
                ))}
              </ul>
            </div>

            <div className="col-span-1">
              <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-secondary">Company</h4>
              <ul className="space-y-4">
                {footerLinks.company.map(link => (
                  <li key={link.label}><Link href={link.href} className="text-primary-foreground/60 hover:text-white transition-colors text-sm font-medium">{link.label}</Link></li>
                ))}
              </ul>
            </div>

            <div className="col-span-2">
              <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-secondary">Join Our Newsletter</h4>
              <p className="text-primary-foreground/60 text-sm mb-6 font-medium">Get the latest task drops and impact reports directly in your inbox.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex-1 text-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                />
                <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-xl font-bold">Join</Button>
              </div>
            </div>
          </div>

          <Separator className="bg-white/10 mb-12" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-primary-foreground/40 font-medium">© {new Date().getFullYear()} Do2Grow Impact Platform. Proudly built for the next generation.</p>
            <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-primary-foreground/40">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
