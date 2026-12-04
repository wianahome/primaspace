import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface CryptoSignal {
  id: string;
  detected_at: string;
  chain_id: string;
  symbol: string;
  name: string | null;
  token_address: string;
  entry_price_usd: number | null;
  liquidity_usd: number | null;
  volume_1h: number | null;
  volume_24h: number | null;
  fdv: number | null;
  age_days: number | null;
  security_status: string | null;
  dex_url: string | null;
  price_after_1h: number | null;
  price_after_24h: number | null;
  max_price_24h: number | null;
  max_gain_pct: number | null;
  final_change_24h_pct: number | null;
  evaluated_at: string | null;
}
