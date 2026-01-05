// supabaseClient.js
import { createClient } from '@supabase/supabase-js';

// For Vite projects, use import.meta.env
// For Create React App, use process.env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
