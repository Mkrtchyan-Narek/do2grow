import { useAuth } from "@/hooks/use-auth";
import { useProfileStats, useMyContributions, useTasks } from "@/hooks/use-tasks";
import Layout from "@/components/Layout";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Coins, CheckCircle2, ListTodo, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: stats, isLoading: isStatsLoading } = useProfileStats();
  const { data: contributions, isLoading: isContributionsLoading } = useMyContributions();
  const { data: tasks, isLoading: isTasksLoading } = useTasks();

  const recentContributions = contributions?.slice(0, 5);
  // Get 3 random open tasks for recommendations
  const recommendedTasks = tasks
    ?.filter(t => t.status === 'open')
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  if (isStatsLoading || isContributionsLoading || isTasksLoading) {
    return (
      <Layout>
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
          </div>
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Welcome back, {user?.firstName}!</h1>
            <p className="text-muted-foreground mt-1">Here's your impact overview for today.</p>
          </div>
          <Link href="/marketplace">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white shadow-lg shadow-secondary/20">
              Find New Tasks
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Reputation Score"
            value={stats?.reputationScore || 0}
            icon={ShieldCheck}
            color="primary"
            description="Verified Trust Level"
          />
          <StatCard
            title="Total Tokens"
            value={stats?.totalTokens || 0}
            icon={Coins}
            color="accent"
            description="Earned for contributions"
          />
          <StatCard
            title="Completed Tasks"
            value={stats?.completedTasks || 0}
            icon={Trophy}
            color="secondary"
            description="Verified submissions"
          />
          <StatCard
            title="Pending"
            value={stats?.pendingTasks || 0}
            icon={ListTodo}
            description="Awaiting verification"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Recent Activity */}
          <Card className="h-full border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display">Recent Activity</CardTitle>
              <Link href="/profile" className="text-sm text-primary hover:underline">View All</Link>
            </CardHeader>
            <CardContent>
              {recentContributions && recentContributions.length > 0 ? (
                <div className="space-y-6">
                  {recentContributions.map((contribution) => (
                    <div key={contribution.id} className="flex items-start gap-4">
                      <div className="mt-1">
                        {contribution.status === 'verified' ? (
                          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                            <Clock className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{contribution.task?.title || "Unknown Task"}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">{contribution.proofContent}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <StatusBadge status={contribution.status} />
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(contribution.createdAt || new Date()), "MMM d, yyyy")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  No contributions yet. Start a task!
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recommended Tasks */}
          <Card className="h-full border-border/50 bg-muted/20">
            <CardHeader>
              <CardTitle className="font-display">Recommended For You</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendedTasks && recommendedTasks.length > 0 ? (
                  recommendedTasks.map((task) => (
                    <div key={task.id} className="bg-card p-4 rounded-xl border border-border hover:border-primary/50 transition-colors group relative">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-bold text-accent uppercase tracking-wider mb-1 block">
                            {task.type}
                          </span>
                          <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                            {task.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {task.description}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="bg-secondary/10 text-secondary font-bold px-2 py-1 rounded text-xs flex items-center gap-1">
                            <Coins className="w-3 h-3" />
                            {task.tokenReward}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-border/50 flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">{task.organizationName}</span>
                        <Link href={`/tasks/${task.id}`}>
                          <Button size="sm" variant="ghost" className="hover:bg-primary hover:text-white h-8 text-xs">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">No tasks available right now.</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

function Clock(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
