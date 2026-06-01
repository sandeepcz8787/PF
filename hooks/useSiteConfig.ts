"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface SiteConfig {
  id: string;
  theme: string;
  accentColor: string;
  fontSans: string;
  fontDisplay: string;
  heroEnabled: boolean;
  projectsEnabled: boolean;
  aboutEnabled: boolean;
  skillsEnabled: boolean;
  contactEnabled: boolean;
  cardStyle: string;
  animationSpeed: string;
  logoUrl?: string | null;
  updatedAt: string;
}

const CONFIG_KEY = ["site-config"];

export function useSiteConfig(initialData?: SiteConfig | null) {
  return useQuery<SiteConfig>({
    queryKey: CONFIG_KEY,
    queryFn: async () => {
      const res = await fetch("/api/config");
      if (!res.ok) throw new Error("Failed to fetch site config");
      return res.json();
    },
    initialData: initialData ?? undefined,
  });
}

export function useUpdateSiteConfig() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<SiteConfig>) => {
      const res = await fetch("/api/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update site config");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: CONFIG_KEY }),
  });
}
