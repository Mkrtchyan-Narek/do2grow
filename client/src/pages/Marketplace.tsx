import { useState } from "react";
import { useTasks } from "@/hooks/use-tasks";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Coins, Search, Briefcase, Users, Leaf, Gamepad2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

const TYPE_ICONS = {
  skill: Briefcase,
  social: Users,
  environmental: Leaf,
  simulated: Gamepad2,
};

export default function Marketplace() {
  const { data: tasks, isLoading } = useTasks();
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredTasks = tasks?.filter((task) => {
    const matchesFilter = filter === "all" || task.type === filter;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) || 
                          task.organizationName.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Opportunity Marketplace</h1>
            <p className="text-muted-foreground mt-1">Find tasks to earn tokens and build your reputation.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search tasks or organizations..." 
              className="pl-9 bg-white border-border/50 focus:border-primary focus:ring-primary/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {["all", "skill", "social", "environmental", "simulated"].map((type) => (
            <Button
              key={type}
              variant={filter === type ? "default" : "outline"}
              onClick={() => setFilter(type)}
              className={cn(
                "capitalize rounded-full",
                filter === type && "shadow-md shadow-primary/25"
              )}
            >
              {type}
            </Button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTasks?.map((task) => {
              const Icon = TYPE_ICONS[task.type as keyof typeof TYPE_ICONS] || Briefcase;
              
              return (
                <div 
                  key={task.id} 
                  className="group bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm",
                      task.type === "environmental" ? "bg-green-500 shadow-green-500/20" :
                      task.type === "social" ? "bg-blue-500 shadow-blue-500/20" :
                      task.type === "simulated" ? "bg-purple-500 shadow-purple-500/20" :
                      "bg-orange-500 shadow-orange-500/20"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="bg-secondary/10 text-secondary font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5" />
                      +{task.tokenReward}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">
                    {task.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1">
                    {task.description}
                  </p>
                  
                  <div className="pt-4 border-t border-border/50 flex items-center justify-between mt-auto">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {task.organizationName}
                    </span>
                    <Link href={`/tasks/${task.id}`}>
                      <Button size="sm" className="rounded-full px-4 group-hover:bg-primary group-hover:text-white transition-colors">
                        Details <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-0.5 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
            
            {filteredTasks?.length === 0 && (
              <div className="col-span-full py-12 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-bold">No tasks found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
