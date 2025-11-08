import { createClient } from "@supabase/supabase-js";

// 🔑 Replace with your own Supabase project URL & anon key
const SUPABASE_URL = "https://uxvxohixnlkaqsvhuxbv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4dnhvaGl4bmxrYXFzdmh1eGJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4NDQ3NDUsImV4cCI6MjA3MjQyMDc0NX0.Owv8v13YErTEB04nkK_g6dEziL6PzuVqNd26Qw3Oi-o";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
