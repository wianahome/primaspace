export type Signal = {
  id: number;
  announcement_id: string;
  kode: string;
  judul: string | null;
  perihal: string | null;
  kategori: string[] | null;
  kata_kunci: string[] | null;
  tgl_pengumuman: string | null;
  capture_date: string;        // YYYY-MM-DD (WIB)
  captured_at: string;
  price_at_capture: number | null;
  price_time: string | null;
  prev_close: number | null;
  lampiran: string[] | null;
  next_day_date: string | null;
  price_next_day: number | null;
  change_abs: number | null;
  change_pct: number | null;
};

export type Candle = { d: string; c: number };      // tanggal (WIB) + harga penutupan
export type History = Record<string, Candle[]>;      // kode -> riwayat harian