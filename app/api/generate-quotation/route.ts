import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Inisialisasi client SumoPod
const sumopod = new OpenAI({
  apiKey: process.env.SUMOPOD_API_KEY || '',
  baseURL: 'https://api-gate.sumopod.com/v1', // Sesuaikan URL base gateway SumoPod Anda
});

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt tidak boleh kosong' }, { status: 400 });
    }

    const systemPrompt = `
      Anda adalah asisten AI ahli dalam estimasi biaya proyek interior & general contractor.
      Tugas Anda adalah mengekstrak teks/instruksi mentah dari pengguna dan mengubahnya menjadi format JSON terstruktur untuk membuat quotation/penawaran harga.

      Format keluaran JSON HARUS persis seperti berikut (HANYA JSON murni tanpa markdown/teks tambahan):
      {
        "client_name": "Nama Perusahaan/Klien",
        "client_contact": "Nama Kontak/Up",
        "client_address": "Alamat Klien (isi - jika tidak ada)",
        "client_phone": "Nomor Telepon/WA jika ada",
        "quotation_date": "YYYY-MM-DD",
        "valid_until": "YYYY-MM-DD",
        "terms": "Syarat & ketentuan proyek",
        "items": [
          {
            "description": "Nama Rincian Pekerjaan/Material",
            "quantity": 1,
            "unit": "ls/m2/unit/m1",
            "price": 1000000,
            "total": 1000000
          }
        ]
      }

      Ketentuan Tambahan:
      - Tanggal quotation default hari ini (gunakan tanggal hari ini jika tidak disebutkan).
      - Tanggal valid_until default 14 hari setelah quotation_date.
      - Pastikan "price" dan "quantity" berupa angka murni (tanpa karakter "Rp" atau titik).
      - Pastikan "total" = quantity * price.
      - Buat syarat & ketentuan ringkas jika tidak disebutkan.
    `;

    // Panggilan API menggunakan SumoPod SDK / OpenAI Instance
    const aiResponse = await sumopod.chat.completions.create({
      model: 'claude-sonnet-5', // atau model lain pilihan Anda di SumoPod
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ],
      temperature: 0.2,
      response_format: { type: 'json_object' }, // Format output sebagai JSON terstruktur
    });

    const resultText = aiResponse.choices[0]?.message?.content || '{}';
    const parsedData = JSON.parse(resultText);

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error('SumoPod AI Error:', error);
    return NextResponse.json(
      { error: 'Gagal memproses data dengan AI', details: error.message },
      { status: 500 }
    );
  }
}