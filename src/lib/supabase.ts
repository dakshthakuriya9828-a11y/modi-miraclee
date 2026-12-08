import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type EnquiryInsert = {
  name: string;
  email: string;
  phone: string;
  event_type: string;
  event_date: string;
  guests: string;
  message: string;
};
