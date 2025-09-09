// src/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://nybmwumlsorezvbmxhmt.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im55Ym13dW1sc29yZXp2Ym14aG10Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MzIxMzYsImV4cCI6MjA3MjEwODEzNn0.NIFQLGlaF7oV-8p-UBL2QuXXZhRY9ga88xbMzgKeWzI";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);