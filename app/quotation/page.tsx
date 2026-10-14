'use client';

import { useState } from 'react';
import { FileText, Send, Sparkles, Loader2, Bot } from 'lucide-react';
import InvoiceMaker from '../invoice/InvoiceMaker';
import QuotationMaker from './QuotationMaker';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'invoice' | 'quotation'>('invoice');
  const [aiPrompt, setAiPrompt] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiGeneratedData, setAiGeneratedData] = useState<any>(null);

  // Fungsi Panggil API AI (SumoPod)
  const handleGenerateAi = async () => {
    if (!aiPrompt.trim()) return alert('Masukkan data/instruksi proyek untuk AI!');

    try {
      setLoadingAi(true);
      const res = await fetch('/api/generate-quotation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      // Simpan hasil ekstraksi AI
      setAiGeneratedData(data);
      alert('✨ Data berhasil diisi oleh AI!');
    } catch (err: any) {
      console.error(err);
      alert('Gagal memproses AI: ' + err.message);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Tab Switcher (Sembunyi saat diprint) */}
      <div className="bg-slate-800 text-white p-3 print:hidden">
        <div className="max-w-4xl mx-auto flex gap-4">
          <button
            onClick={() => setActiveTab('invoice')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition cursor-pointer ${
              activeTab === 'invoice'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText size={18} /> Invoice Generator
          </button>
          <button
            onClick={() => setActiveTab('quotation')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition cursor-pointer ${
              activeTab === 'quotation'
                ? 'bg-teal-600 text-white'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Send size={18} /> Penawaran Harga (Quotation)
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 print:p-0">
        {/* KOTAK INPUT AI ASSISTANT (Sembunyi saat diprint) */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-white mb-6 shadow-xl print:hidden">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-amber-500/20 text-amber-400 rounded-lg">
              <Bot size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                Asisten AI Auto-Fill
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-mono">
                  Claude Sonnet 5
                </span>
              </h2>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Ketik instruksi proyek di sini... (Contoh: Buatkan invoice PT Bali Indah, Pak Hendra. Renovasi kamar mandi 10m2 harga 2.5jt/m2...)"
              className="w-full text-xs text-slate-200 bg-slate-800 p-3 rounded-xl border border-slate-700 focus:ring-1 focus:ring-amber-500 outline-none resize-none h-16 placeholder:text-slate-500"
            />
            <button
              onClick={handleGenerateAi}
              disabled={loadingAi}
              type="button"
              className="sm:w-36 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs px-4 py-3 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50 shrink-0 cursor-pointer"
            >
              {loadingAi ? (
                <>
                  <Loader2 className="animate-spin" size={16} /> Memproses
                </>
              ) : (
                <>
                  <Sparkles size={16} /> Isi Form AI
                </>
              )}
            </button>
          </div>
        </div>

        {/* Render Komponen Aktif dengan melempar data AI melalui prop initialData */}
        {activeTab === 'invoice' ? (
          <QuotationMaker initialData={aiGeneratedData} />
        ) : (
          <InvoiceMaker initialData={aiGeneratedData} />
        )}
      </div>
    </div>
  );
}