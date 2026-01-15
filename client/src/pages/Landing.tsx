import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { ArrowRight, CheckCircle2, TrendingUp, ShieldCheck, Users } from "lucide-react";

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground overflow-x-hidden">
      {/* Navigation */}
      <header className="px-6 py-4 flex justify-between items-center max-w-7xl mx-auto w-full absolute top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-green-600 flex items-center justify-center text-white shadow-lg shadow-green-500/20">
            <TrendingUp className="w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Do2Grow</span>
        </div>
        <div className="flex gap-4">
          {user ? (
            <Link href="/dashboard">
              <Button>Dashboard</Button>
            </Link>
          ) : (
            <a href="/api/login">
              <Button>Log In</Button>
            </a>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border/60 shadow-sm text-sm font-medium text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Empowering the next generation
            </div>
            
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-primary">
              Turn contribution into <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-green-400">Verified Reputation</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Complete tasks, earn tokens, and build a verified portfolio of your skills and social impact. Do2Grow bridges the gap between effort and opportunity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href={user ? "/dashboard" : "/api/login"}>
                <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-105">
                  Get Started Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-muted/50">
                How it Works
              </Button>
            </div>
          </div>

          <div className="relative lg:h-[600px] animate-in slide-in-from-right-8 duration-1000 fade-in hidden lg:block">
             {/* Abstract Dashboard UI Composition */}
             <div className="absolute top-10 right-10 w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 rounded-[40px] border border-white/50 shadow-2xl p-6 rotate-[-6deg] hover:rotate-0 transition-transform duration-500 ease-out z-10">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                      <ShieldCheck className="w-8 h-8 text-secondary" />
                   </div>
                   <div>
                      <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
                      <div className="h-3 w-20 bg-gray-100 rounded" />
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="h-24 bg-white rounded-2xl shadow-sm border border-gray-100 p-4" />
                   <div className="h-24 bg-white rounded-2xl shadow-sm border border-gray-100 p-4" />
                   <div className="h-24 bg-white rounded-2xl shadow-sm border border-gray-100 p-4" />
                </div>
             </div>
             
             {/* Floating Badge */}
             <div className="absolute bottom-20 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 z-20 animate-bounce delay-700">
                <div className="flex items-center gap-3">
                   <div className="bg-accent/10 p-2 rounded-lg text-accent">
                      <Users className="w-6 h-6" />
                   </div>
                   <div>
                      <p className="text-sm font-bold text-gray-900">Community Impact</p>
                      <p className="text-xs text-green-500 font-bold">+250 Tokens Earned</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Why Do2Grow?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We provide a structured path for young people to gain experience and prove their worth to future employers or institutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Verified Experience",
                desc: "Every task you complete is verified by our partners, creating an immutable record of your work."
              },
              {
                icon: TrendingUp,
                title: "Skill Development",
                desc: "Gain real-world skills through tasks ranging from environmental action to digital simulations."
              },
              {
                icon: Users,
                title: "Social Impact",
                desc: "Contribute to your community and track the tangible impact of your efforts over time."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-secondary" />
            <span className="font-display font-bold text-xl">Do2Grow</span>
          </div>
          <p className="text-sm opacity-60">© {new Date().getFullYear()} Do2Grow Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
