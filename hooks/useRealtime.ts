"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";

/**
 * Subscribes to Supabase Realtime changes on the Project table.
 * When any INSERT/UPDATE/DELETE occurs, it invalidates the React Query cache
 * so the UI automatically refreshes with fresh data.
 */
export function useRealtimeProjects() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel("projects-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "Project" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["projects"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);
}

/**
 * Subscribes to Supabase Realtime changes on the HeroSection table.
 */
export function useRealtimeHero() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel("hero-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "HeroSection" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["hero"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);
}

/**
 * Subscribes to Supabase Realtime changes on the BlogPost table.
 */
export function useRealtimeBlog() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel("blog-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "BlogPost" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["blog"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);
}
