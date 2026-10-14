'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Printer, MapPin, Phone, Mail, Building2, ArrowLeft, MessageSquare } from 'lucide-react';
import { supabase } from '@/app/utils/supabase';

interface QuotationHeader {
  id: string;
  quotation_number: string;
  quotation_date: string;
  valid_until: string;
  sender_name: string;
  sender_address: string;
  sender_email: string;
  sender_phone: string;
  client_name: string;
  client_contact: string;
  client_address: string;
  client_email: string;
  client_whatsapp: string;
  subtotal: number;
  discount_amount: number;
  tax_rate: number;
  tax_amount: number;
  grand_total: number;
  terms: string;
}

interface QuotationItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  price: number;
  total: number;
}

export default function QuotationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const quotationId = params?.id as string;

  const [data, setData] = useState<QuotationHeader | null>(null);
  const [items, setItems] = useState<QuotationItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (quotationId) {
      fetchQuotationDetail();
    }
  }, [quotationId]);

  const fetchQuotationDetail = async () => {
    try {
      setLoading(true);

      // 1. Fetch Header Quotation
      const { data: headerData, error: headerError } = await supabase
        .from('quotations')
        .select('*')
        .eq('id', quotationId)
        .single();

      if (headerError) throw headerError;
      setData(headerData);

      // 2. Fetch Quotation Items
      const { data: itemsData, error: itemsError } = await supabase
        .from('quotation_items')
        .select('*')
        .eq('quotation_id', quotationId)
        .order('created_at', { ascending: true });

      if (itemsError) throw itemsError;
      setItems(itemsData || []);
    } catch (err) {
      console.error('Error fetching quotation detail:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsApp = () => {
    if (!data) return;
    const cleanPhone = (data.client_whatsapp || '').replace(/[^0-9]/g, '');
    const message = `Halo ${data.client_contact || data.client_name},\nBerikut kami lampirkan Penawaran Harga No: *${data.quotation_number}* sebesar *${formatCurrency(data.grand_total)}*.\n\nTerima kasih,\n*${data.sender_name}*`;
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center text-slate-500 font-sans">
        <p>Memuat data penawaran...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-100 p-8 flex flex-col items-center justify-center font-sans">
        <p className="text-slate-600 mb-4">Data penawaran tidak ditemukan.</p>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-xs font-semibold"
        >
          <ArrowLeft size={16} /> Kembali
        </button>
      </div>
    );
  }

  return (
    <>
      {/* CSS Cetak / PDF */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 10mm;
          }
          body {
            background-color: white !important;
            -webkit-print-color-adjust: exact;
          }
          nav, footer, header, .print\:hidden, .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="min-h-screen bg-slate-100 p-4 md:p-8 print:p-0 print:bg-white font-sans">
        {/* Action Bar */}
        <div className="max-w-4xl mx-auto mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
          <button
            onClick={() => router.push('/quotation/daftar')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold text-xs bg-white border border-slate-200 px-3.5 py-2 rounded-lg shadow-sm transition"
          >
            <ArrowLeft size={16} /> Kembali ke Daftar
          </button>

          <div className="flex items-center gap-2">
            {data.client_whatsapp && (
              <button
                onClick={handleSendWhatsApp}
                type="button"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-medium transition shadow text-xs"
              >
                <MessageSquare size={16} /> Kirim WA
              </button>
            )}

            <button
              onClick={handlePrint}
              type="button"
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-lg font-medium transition shadow text-xs"
            >
              <Printer size={16} /> Cetak / Download PDF
            </button>
          </div>
        </div>

        {/* Lembar Invoice / Penawaran */}
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-lg print:shadow-none print:p-2 border border-slate-200 print:border-none">
          {/* Header Kontraktor */}
          <div className="flex flex-col md:flex-row justify-between items-start border-b-2 border-slate-800 pb-6 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center text-amber-400 font-extrabold text-3xl shadow-inner border border-slate-700">
                P<span className="text-white text-xl">.</span>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-black tracking-tight text-slate-900">PrimaSpace</span>
                  <span className="w-2 h-2 rounded-full bg-amber-500 mt-2"></span>
                </div>
                <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase">
                  General Contractor & Interior Design
                </p>
                <div className="mt-1 text-xs text-slate-500 space-y-0.5">
                  <p className="flex items-center gap-1.5"><MapPin size={12} className="text-amber-500" /> {data.sender_address}</p>
                  <p className="flex items-center gap-1.5"><Phone size={12} className="text-amber-500" /> {data.sender_phone} | <Mail size={12} className="text-amber-500" /> {data.sender_email}</p>
                </div>
              </div>
            </div>

            {/* Quotation Info */}
            <div className="text-right w-full md:w-auto">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-wider">
                PENAWARAN HARGA
              </h2>
              <p className="text-xs text-amber-600 font-bold tracking-widest uppercase mb-3">Project Quotation</p>
              
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex justify-between md:justify-end gap-3">
                  <span className="font-semibold text-slate-500">No. Penawaran:</span>
                  <span className="font-mono font-bold text-slate-800">{data.quotation_number}</span>
                </div>
                <div className="flex justify-between md:justify-end gap-3">
                  <span className="font-semibold text-slate-500">Tanggal:</span>
                  <span>{data.quotation_date}</span>
                </div>
                <div className="flex justify-between md:justify-end gap-3 text-amber-700 font-medium">
                  <span>Berlaku S.d:</span>
                  <span>{data.valid_until}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pengirim & Penerima */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 p-4 rounded-lg bg-slate-50 border border-slate-100 print:bg-transparent print:p-0 print:border-none">
            <div>
              <h3 className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Building2 size={14} /> Penyedia Jasa Kontraktor
              </h3>
              <p className="font-bold text-slate-800 text-sm mb-1">{data.sender_name}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{data.sender_address}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-2">Kepada (Calon Klien)</h3>
              <p className="font-bold text-slate-800 text-sm">{data.client_name}</p>
              {data.client_contact && <p className="text-xs text-slate-700 italic mb-1">Up: {data.client_contact}</p>}
              <p className="text-xs text-slate-600 leading-relaxed">{data.client_address}</p>
            </div>
          </div>

          {/* Tabel Rincian Pekerjaan */}
          <div className="my-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-800 text-slate-800 text-xs font-bold uppercase tracking-wider bg-slate-100 print:bg-transparent">
                  <th className="py-2.5 px-3">Rincian Pekerjaan / Material</th>
                  <th className="py-2.5 px-2 w-16 text-center">Volume</th>
                  <th className="py-2.5 px-2 w-20 text-center">Satuan</th>
                  <th className="py-2.5 px-2 w-32 text-right">Harga Satuan</th>
                  <th className="py-2.5 px-2 w-32 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 print:hover:bg-transparent">
                    <td className="py-2.5 px-3 font-medium text-slate-800">{item.description}</td>
                    <td className="py-2.5 px-2 text-center text-slate-700">{item.quantity}</td>
                    <td className="py-2.5 px-2 text-center text-slate-500">{item.unit}</td>
                    <td className="py-2.5 px-2 text-right text-slate-700">{formatCurrency(item.price)}</td>
                    <td className="py-2.5 px-2 text-right font-semibold text-slate-800">
                      {formatCurrency(item.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Syarat & Ringkasan Total */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-t border-slate-200 pt-6">
            <div className="w-full md:w-1/2">
              <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-2">
                Syarat & Ketentuan Proyek:
              </h4>
              <p className="text-xs text-slate-600 whitespace-pre-line leading-relaxed bg-slate-50 p-3 rounded border border-slate-200 print:bg-transparent print:border-none print:p-0">
                {data.terms}
              </p>
            </div>

            <div className="w-full md:w-72 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal Pekerjaan</span>
                <span className="font-medium text-slate-800">{formatCurrency(data.subtotal)}</span>
              </div>

              {data.discount_amount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Potongan Harga</span>
                  <span className="font-medium text-slate-800">- {formatCurrency(data.discount_amount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Pajak PPN ({data.tax_rate}%):</span>
                <span className="font-medium text-slate-800">{formatCurrency(data.tax_amount)}</span>
              </div>

              <div className="flex justify-between text-slate-900 text-sm font-black border-t-2 border-slate-800 pt-2">
                <span>TOTAL ESTIMASI</span>
                <span className="text-amber-600">{formatCurrency(data.grand_total)}</span>
              </div>
            </div>
          </div>

          {/* Tanda Tangan */}
          <div className="mt-12 pt-6 border-t border-slate-200 flex justify-between items-end text-center text-xs text-slate-600">
            <div>
              <p className="mb-16">Disetujui Oleh (Klien),</p>
              <p className="font-bold underline text-slate-900">{data.client_contact || '____________________'}</p>
              <p className="text-slate-500">{data.client_name}</p>
            </div>
            <div>
              <p className="mb-16">Hormat Kami,</p>
              <p className="font-bold underline text-slate-900">{data.sender_name}</p>
              <p className="text-slate-500">Project Estimator / Director</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}