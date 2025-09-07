import { createClient } from "@supabase/supabase-js";

const createSupabaseClient = () => {
    const supabase = createClient(import.meta.env.VITE_SUPABASE_PROJECT_URL, import.meta.env.VITE_SUPABASE_PROJECT_ANON_KEY);
    return supabase;
}

export {createSupabaseClient};