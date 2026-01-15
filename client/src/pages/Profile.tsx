import { useAuth } from "@/hooks/use-auth";
import { useProfileStats, useMyContributions } from "@/hooks/use-tasks";
import Layout from "@/components/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Coins, Shield, Medal, Calendar } from "lucide-react";
import { format } from "date-fns";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

export default function Profile() {
  const { user } = useAuth();
  const { data: stats, isLoading: isStatsLoading } = useProfileStats();
  const { data: contributions, isLoading: isHistoryLoading } = useMyContributions();

  if (isStatsLoading || isHistoryLoading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto space-y-8">
          <Skeleton className="h-48 rounded-2xl" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </Layout>
    );
  }

  // Calculate contributions by type for chart
  const typeData = contributions?.reduce((acc: any, curr) => {
    const type = curr.task?.type || "unknown";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(typeData || {}).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Profile Card */}
        <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-8 md:p-12 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/10 backdrop-blur border-4 border-white/20 flex items-center justify-center text-4xl md:text-5xl font-bold shadow-2xl">
              {user?.firstName?.charAt(0)}
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">{user?.firstName} {user?.lastName}</h1>
              <p className="text-primary-foreground/70 flex items-center justify-center md:justify-start gap-2">
                <Shield className="w-4 h-4" />
                Trusted Contributor since {format(new Date(), 'yyyy')}
              </p>
              
              <div className="flex flex-wrap gap-4 mt-6 justify-center md:justify-start">
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/10 flex items-center gap-3">
                  <Coins className="w-5 h-5 text-accent" />
                  <div>
                    <span className="block text-xl font-bold leading-none">{stats?.totalTokens}</span>
                    <span className="text-xs opacity-70">Tokens Earned</span>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/10 flex items-center gap-3">
                  <Medal className="w-5 h-5 text-secondary" />
                  <div>
                    <span className="block text-xl font-bold leading-none">{stats?.reputationScore}</span>
                    <span className="text-xs opacity-70">Reputation Score</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content: History */}
          <div className="md:col-span-2 space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-display">Contribution History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {contributions && contributions.length > 0 ? (
                    contributions.map((contribution, index) => (
                      <div key={contribution.id}>
                        {index > 0 && <Separator className="my-6 bg-border/50" />}
                        <div className="flex gap-4">
                          <div className="mt-1">
                            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                              {contribution.status === 'verified' ? (
                                <Medal className="w-5 h-5 text-secondary" />
                              ) : (
                                <Calendar className="w-5 h-5 text-muted-foreground" />
                              )}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-bold text-lg">{contribution.task?.title}</h4>
                              <StatusBadge status={contribution.status} />
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {contribution.task?.organizationName} • {format(new Date(contribution.createdAt || new Date()), "PPP")}
                            </p>
                            <div className="bg-muted/30 p-3 rounded-lg border border-border/50 text-sm">
                              <p className="font-medium text-xs text-muted-foreground mb-1 uppercase">Proof Submitted</p>
                              {contribution.proofContent}
                            </div>
                            {contribution.feedback && (
                              <div className="mt-2 text-sm bg-blue-50 text-blue-800 p-3 rounded-lg border border-blue-100">
                                <span className="font-bold">Feedback:</span> {contribution.feedback}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      No contributions yet. Go to the marketplace to get started!
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar: Analytics */}
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-display text-lg">Impact Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis hide />
                      <Tooltip 
                        cursor={{fill: 'transparent'}}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/10 to-green-100/50 border-secondary/20">
              <CardHeader>
                <CardTitle className="font-display text-lg text-secondary-foreground">Next Milestone</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Earn <span className="font-bold text-foreground">50 more tokens</span> to reach Level 2 Contributor status.
                </p>
                <div className="w-full h-2 bg-secondary/20 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-3/4 rounded-full" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
