// Pusat pengaturan menu dashboard.
// Mau menambah menu baru? Cukup tambahkan satu baris di customMenu.

export const BASE = '/data-dashboard';

export type MenuItem = {
  label: string;
  href: string;
};

// Menu di bagian atas sidebar (sebelum daftar tabel otomatis).
export const customMenu: MenuItem[] = [
  { label: 'Ringkasan', href: BASE },
  // Contoh menambah menu lain (buat dulu halamannya di app/data-dashboard/(panel)/laporan/page.tsx):
  // { label: 'Laporan', href: `${BASE}/laporan` },
];

// Tabel atau view yang TIDAK ingin tampil di sidebar (nama persis).
export const hiddenTables: string[] = [
  // 'wa_messages',
];
