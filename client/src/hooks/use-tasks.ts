import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type ContributionInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

// ============================================
// TASKS
// ============================================

export function useTasks() {
  return useQuery({
    queryKey: [api.tasks.list.path],
    queryFn: async () => {
      const res = await fetch(api.tasks.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch tasks");
      return api.tasks.list.responses[200].parse(await res.json());
    },
  });
}

export function useTask(id: number) {
  return useQuery({
    queryKey: [api.tasks.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.tasks.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch task");
      return api.tasks.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// ============================================
// CONTRIBUTIONS
// ============================================

export function useCreateContribution() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ContributionInput) => {
      const res = await fetch(api.contributions.create.path, {
        method: api.contributions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.contributions.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 401) throw new Error("Please log in to submit contributions");
        throw new Error("Failed to submit contribution");
      }
      return api.contributions.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.contributions.listMine.path] });
      queryClient.invalidateQueries({ queryKey: [api.profile.stats.path] });
      toast({
        title: "Success!",
        description: "Your proof has been submitted for verification.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMyContributions() {
  return useQuery({
    queryKey: [api.contributions.listMine.path],
    queryFn: async () => {
      const res = await fetch(api.contributions.listMine.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch contributions");
      return api.contributions.listMine.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// PROFILE
// ============================================

export function useProfileStats() {
  return useQuery({
    queryKey: [api.profile.stats.path],
    queryFn: async () => {
      const res = await fetch(api.profile.stats.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch stats");
      return api.profile.stats.responses[200].parse(await res.json());
    },
  });
}
