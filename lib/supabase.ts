import { createClient } from "@supabase/supabase-js";

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseUrl = (rawUrl && !rawUrl.includes("[") && !rawUrl.includes("your-")) 
  ? rawUrl 
  : "https://dummy.supabase.co";

const rawKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseAnonKey = (rawKey && !rawKey.includes("your-")) 
  ? rawKey 
  : "dummy";

// Browser/Client-side Supabase client (used for Realtime subscriptions)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

