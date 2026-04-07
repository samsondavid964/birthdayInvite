import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xaerbvxjnintjnxuzxxv.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhhZXJidnhqbmludGpueHV6eHh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU1NDAyNzUsImV4cCI6MjA5MTExNjI3NX0.vWIVXKgEWukzUen2oZTlc8beRxRAzF8eEjXzsD6f9Es";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface PotluckClaim {
  id: number;
  item_id: string;
  claimed_by: string;
  message: string;
  created_at: string;
}
