"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { HeroSection } from "@/types";

const HERO_KEY = ["hero"];

export function useHero(initialData?: HeroSection | null) {
  return useQuery<HeroSection>({
    queryKey: HERO_KEY,
    queryFn: async () => {
      const res = await fetch("/api/hero");
      if (!res.ok) throw new Error("Failed to fetch hero");
      return res.json();
    },
    initialData: initialData ?? undefined,
  });
}

export function useUpdateHero() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<HeroSection>) => {
      const res = await fetch("/api/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update hero");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: HERO_KEY }),
  });
}
