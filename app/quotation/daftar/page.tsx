'use client';

import React, { useEffect, useState } from 'react';
import { Eye, Edit, Trash2, Copy, Plus } from 'lucide-react';
import { supabase } from '@/app/utils/supabase';
import { useRouter } from 'next/navigation';

interface Quotation {
  id: string;
  quotation_number: string;
  quotation_date: string;
  client_name: string;
  client_contact: string;
  grand_total: number;
  created_at: string;
}

export default function QuotationList() {
  const router = useRouter();
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchQuotations();
  }, []);

  // Fetch Data Penawaran
  const fetchQuotations = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('quotations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setQuotations(data);
    } catch (err) {
      console.error('Error fetching quotations:', err);
    } finally {
      setLoading(false);
    }
  };

  // 1. HAPUS DATA
  const handleDelete = async (id: string) => {
    try {
      // Hapus rincian item terlebih dahulu (jika tidak ada CASCADE constraint di database)
      await supabase.from('quotation_items').delete().eq('quotation_id', id);

      // Hapus header quotation
      const { error } = await supabase.from('quotations').delete().eq('id', id);

      if (error) throw error;

      // Update state lokal
      setQuotations((prev) => prev.filter((item) => item.id !== id));
      setDeletingId(null);
    } catch (err) {
      console.error('Gagal menghapus data:', err);
      alert('Gagal menghapus quotation.');
    }
  };

  // 2. COPY / DUPLIKAT DATA
  const handleDuplicate = async (quotation: Quotation) => {
    try {
      // Fetch header & detail item asli
      const { data: originalHeader } = await supabase
        .from('quotations')
        .select('*')
        .eq('id', quotation.id)
        .single();

      const { data: originalItems } = await supabase
        .from('quotation_items')
        .select('*')
        .eq('quotation_id', quotation.id);

      if (!originalHeader) return;

      // Buat nomor quotation baru
      const newQuotationNumber = `${originalHeader.quotation_number}-COPY`;

      // Salin data header tanpa 'id' dan 'created_at'
      const { id, created_at, ...headerData } = originalHeader;
      const { data: newHeader, error: headerError } = await supabase
        .from('quotations')
        .insert([{ ...headerData, quotation_number: newQuotationNumber }])
        .select()
        .single();

      if (headerError) throw headerError;

      // Salin item jika ada
      if (originalItems && originalItems.length > 0 && newHeader) {
        const newItems = originalItems.map(({ id, created_at, quotation_id, ...item }) => ({
          ...item,
          quotation_id: newHeader.id,
        }));

        const { error: itemsError } = await supabase.from('quotation_items').insert(newItems);
        if (itemsError) throw itemsError;
      }

      // Refresh list
      fetchQuotations();
      alert(`Berhasil menduplikat sebagai ${newQuotationNumber}`);
    } catch (err) {
      console.error('Gagal menduplikat data:', err);
      alert('Gagal menduplikat quotation.');
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Daftar Penawaran Harga</h1>
            <p className="text-xs text-slate-500">
              Kelola, cetak, edit, atau duplikat riwayat quotation
            </p>
          </div>
          <a
            href="/"
            className="inline-flex items-center gap-1 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2 rounded-lg shadow transition"
          >
            <Plus size={16} /> Buat Baru
          </a>
        </div>

        {loading ? (
          <div className="bg-white p-8 rounded-xl shadow text-center text-slate-500">
            Memuat data invoice...
          </div>
        ) : quotations.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow text-center text-slate-500">
            Belum ada data penawaran yang tersimpan.
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">No. Penawaran</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Klien</th>
                  <th className="py-3 px-4 text-right">Total Estimasi</th>
                  <th className="py-3 px-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                {quotations.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-mono font-bold text-amber-600">
                      {item.quotation_number}
                    </td>
                    <td className="py-3 px-4">{item.quotation_date}</td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{item.client_name}</div>
                      <div className="text-slate-400 text-[11px]">{item.client_contact}</div>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">
                      {formatCurrency(item.grand_total)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* LIHAT DETAIL */}
                        <button
                          onClick={() => router.push(`/quotation/${item.id}`)}
                          title="Lihat / Cetak"
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition cursor-pointer"
                        >
                          <Eye size={15} />
                        </button>

                        {/* EDIT */}
                        <button
                          onClick={() => router.push(`/quotation/?edit=${item.id}`)}
                          title="Edit"
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition cursor-pointer"
                        >
                          <Edit size={15} />
                        </button>

                        {/* COPY / DUPLIKAT */}
                        <button
                          onClick={() => handleDuplicate(item)}
                          title="Duplikat"
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded transition cursor-pointer"
                        >
                          <Copy size={15} />
                        </button>

                        {/* HAPUS */}
                        <button
                          onClick={() => setDeletingId(item.id)}
                          title="Hapus"
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded transition cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL KONFIRMASI HAPUS */}
      {deletingId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-base font-bold text-slate-800 mb-2">Konfirmasi Hapus</h3>
            <p className="text-xs text-slate-600 mb-6">
              Apakah Anda yakin ingin menghapus data penawaran ini? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeletingId(null)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deletingId)}
                className="px-3 py-1.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}