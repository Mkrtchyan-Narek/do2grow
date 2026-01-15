import { useState } from "react";
import { useRoute } from "wouter";
import { useTask, useCreateContribution } from "@/hooks/use-tasks";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Coins, MapPin, Building2, CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function TaskDetails() {
  const [match, params] = useRoute("/tasks/:id");
  const id = Number(params?.id);
  const { data: task, isLoading } = useTask(id);
  const { mutate: submitProof, isPending } = useCreateContribution();
  
  const [proof, setProof] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = () => {
    if (!task) return;
    submitProof({
      taskId: task.id,
      proofContent: proof,
    }, {
      onSuccess: () => {
        setIsDialogOpen(false);
        setProof("");
      }
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto space-y-8">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </Layout>
    );
  }

  if (!task) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Task not found</h2>
          <Link href="/marketplace">
            <Button variant="link">Back to Marketplace</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <Link href="/marketplace">
          <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Marketplace
          </Button>
        </Link>

        <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-start mb-8">
            <div>
              <div className="flex gap-2 mb-3">
                <Badge variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20">
                  {task.type}
                </Badge>
                <Badge variant="outline" className={task.status === 'open' ? 'bg-green-50 text-green-700 border-green-200' : ''}>
                  {task.status}
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
                {task.title}
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="w-4 h-4" />
                <span className="font-medium">{task.organizationName}</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-4 rounded-2xl shadow-lg shadow-primary/20 min-w-[140px] text-center">
              <span className="text-sm font-medium opacity-80 block mb-1">Reward</span>
              <div className="flex items-center justify-center gap-2 text-2xl font-bold">
                <Coins className="w-6 h-6 text-accent" />
                {task.tokenReward}
              </div>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-10">
            <h3 className="font-display font-bold text-xl mb-4">Description</h3>
            <p className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
              {task.description}
            </p>
          </div>

          <div className="bg-muted/30 rounded-xl p-6 border border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold mb-1">Ready to contribute?</h4>
              <p className="text-sm text-muted-foreground">
                Complete the task and submit proof to earn your tokens.
              </p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="w-full md:w-auto bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20">
                  Start Task & Submit Proof
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Submit Proof of Work</DialogTitle>
                  <DialogDescription>
                    Describe what you did or paste a link to your work (Google Doc, GitHub PR, photo URL, etc).
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <Textarea 
                    placeholder="I completed this task by..." 
                    className="min-h-[150px] resize-none focus:border-primary"
                    value={proof}
                    onChange={(e) => setProof(e.target.value)}
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleSubmit} disabled={isPending || !proof.trim()} className="bg-primary text-primary-foreground">
                    {isPending ? "Submitting..." : "Submit for Verification"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </Layout>
  );
}
