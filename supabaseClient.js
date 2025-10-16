import { createClient } from "@supabase/supabase-js";

// ✅ Use your actual project credentials here
const SUPABASE_URL = "https://xehshtmsqgimkgwwjvyy.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhlaHNodG1zcWdpbWtnd3dqdnl5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk4MTc0MjcsImV4cCI6MjA3NTM5MzQyN30.cmkgQzL631WHEBAKU9UBjfOA1Bkbx9QoOMC3iMj_uBQ";

// ✅ Create the Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
