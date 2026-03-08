import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://edlrscxqfdfordnyhley.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_YOd6eiwo4uqWGghzsQ2qMA_NkdC0hbI";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);  