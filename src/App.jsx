import { useState } from 'react';


const initialQuestions = [
  { id: 1, label: 'Nama Lengkap', type: 'text', placeholder: 'Untuk keperluan data statistik' },
  { id: 2, label: 'Asal Dusun / RT / RW', type: 'text', placeholder: 'Contoh: Dusun Mongging Barat, RT 01/RW 02' },
  { id: 3, label: 'Secara keseluruhan, seberapa puaskah Anda dengan kinerja Pemerintah Desa periode ini?', type: 'select', options: ['Sangat Puas', 'Puas', 'Cukup Puas', 'Kurang Puas', 'Tidak Puas Sama Sekali'] },
  { id: 4, label: 'Menurut Anda, program apa yang paling berhasil di desa pademawu?', type: 'text', placeholder: 'Contoh: Perbaikan jalan, Bantuan sosial, dll.' },
];


const prankQuestions = [
  { id: 5, label: 'Seberapa sering Anda melihat aparat desa menyapa warga secara langsung?', type: 'select', options: ['Sangat Sering', 'Sering', 'Jarang', 'Tidak Pernah'] },
  { id: 6, label: 'Beri nilai (1-5) untuk kecepatan pelayanan administrasi di kantor desa.', type: 'number', placeholder: '1 = Buruk, 5 = Sangat Baik' },
  { id: 7, label: 'Apakah Anda setuju jika warna cat kantor desa diganti tahun depan?', type: 'select', options: ['Sangat Setuju', 'Setuju', 'Ragu-ragu', 'Tidak Setuju'] },
  { id: 8, label: 'Menurut Anda, seberapa berpengaruh senyuman Sekretaris Desa terhadap kenyamanan warga?', type: 'select', options: ['Sangat Berpengaruh', 'Cukup Berpengaruh', 'Tidak Ada Pengaruhnya'] },
  { id: 9, label: 'Usulkan slogan yang cocok untuk Desa Pademawu Timur.', type: 'textarea', placeholder: 'Contoh: "Maju Bersama, Sejahtera Selamanya"' },
  { id: 10, label: 'Jika desa kita adalah sebuah Kerajaan, apa nama yang cocok untuk Kerajaan tersebut?', type: 'text', placeholder: 'Contoh: Kerajaan Pademawu Agung' },
  { id: 11, label: 'Konfirmasi ulang tingkat kepuasan Anda (untuk validasi data paling akhir)', type: 'select', options: ['Masih Sangat Puas', 'Tetap Puas', 'Jadi Ragu-ragu', 'Mulai Tidak Puas'] },
];


function App() {
  const [questions, setQuestions] = useState(initialQuestions);
  const [showPrankMessage, setShowPrankMessage] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); setLoading(true);
    setTimeout(() => {
      if (questions.length >= initialQuestions.length + prankQuestions.length) {
        setShowPrankMessage(true);
      } else {
        setQuestions(prev => [...prev, prankQuestions[questions.length - initialQuestions.length]]);
      }
      setLoading(false); window.scrollTo(0, document.body.scrollHeight);
    }, 1200);
  };

  return (
    <div className="bg-gray-200 min-h-screen font-serif text-black flex justify-center p-4">
      <div className="container bg-white max-w-4xl shadow-lg border border-gray-300 relative">
        
         <header className="text-center pt-8 pb-2">
            
            <img 
              src="/favicon.ico" 
              alt="Logo Kabupaten Pamekasan" 
              className="w-25 h-24 absolute left-10 top-8"
            />
            <h1 className="font-bold text-lg leading-tight">PEMERINTAH KABUPATEN PAMEKASAN</h1>
            <h2 className="font-bold text-lg leading-tight">KECAMATAN PADEMAWU</h2>
            <h3 className="font-bold text-2xl leading-tight">DESA PADEMAWU TIMUR</h3>
            <p className="text-sm">Desa Pademawu Timur Kecamatan Pademawu Kode Pos 69321</p>
        </header>
        <hr className="border-t-4 border-black mb-1"/>
        <hr className="border-t-1 border-black"/>

        <main className="p-8 md:p-10">
          {!showPrankMessage ? (
            <>
              <div className="text-center mb-8">
                <h4 className="text-xl font-bold underline">SURVEI KINERJA DAN KEPUASAN MASYARAKAT</h4>
                <p>Nomor: 04 / VII / PEMDES / 2025</p>
              </div>

              <div className="space-y-4 text-justify mb-8">
                <p>
                  Dalam rangka evaluasi dan peningkatan kualitas pelayanan, kami dari pemerintah desa memohon partisipasi Bapak/Ibu/Saudara/i untuk mengisi survei ini dengan jujur. Jawaban Anda akan sangat berarti bagi kemajuan Desa Pademawu Timur ke depannya.
                </p>
              </div>
              
              <form onSubmit={handleSubmit}>
                
                <div className="space-y-8">
                  {questions.map((q) => (
                    <div key={q.id}>
                      <label htmlFor={`q-${q.id}`} className="block text-md font-semibold text-gray-700 mb-2">
                        {q.label}
                      </label>
                      {q.type === 'select' ? (
                        <select id={`q-${q.id}`} required className="w-full bg-gray-50 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500">
                          <option value="">-- Pilih Jawaban --</option>
                          {q.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                      ) : q.type === 'textarea' ? (
                          <textarea id={`q-${q.id}`} rows="4" required placeholder={q.placeholder} className="w-full bg-gray-50 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"/>
                      ) : (
                        <input type={q.type} id={`q-${q.id}`} placeholder={q.placeholder} required className="w-full bg-gray-50 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"/>
                      )}
                    </div>
                  ))}
                </div>
                <button type="submit" disabled={loading} className="w-full mt-10 bg-gray-800 text-white font-bold py-3 px-4 rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 transition-transform transform active:scale-95 disabled:bg-gray-400">
                  {loading ? 'MENYIMPAN JAWABAN...' : 'LANJUT KE BAGIAN BERIKUTNYA'}
                </button>
              </form>
            </>
          ) : (
            
            <div className="text-center py-16 px-4">
              <h1 className="text-5xl font-black text-red-600 mb-4 animate-pulse">ANDA KENA PRANK!</h1>
              <p className="text-gray-700 text-lg mb-2">Ini hanyalah survei fiktif. Terima kasih sudah berpartisipasi!</p>
              <p className="text-gray-600">Kinerja aparat desa tentu tidak dinilai dari pertanyaan absurd ini. 😉</p>
            </div>
            
          )}
        </main>

       
        {!showPrankMessage && (
         <footer className="w-full p-10">
    <div className="flex justify-end">
        <div className="text-center">
            <p>Pamekasan, 15 Agustus 2025</p>
            <p className="font-bold">KEPALA DESA PADEMAWU TIMUR</p>
            
            {/* --- TANDA TANGAN BARU YANG LEBIH OTENTIK --- */}
            <div className="h-28 my-1 flex justify-center items-center">
                <svg className="h-full w-64 text-black" viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">
                    <path 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        d="M 50 100 C 60 40, 90 40, 110 90 S 150 140, 180 100 C 200 80, 220 70, 240 90 S 290 130, 320 80"
                    />
                    <path 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="4" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        d="M 70 115 Q 190 135, 310 105"
                    />
                </svg>
            </div>

            <div>
                <p className="font-bold underline">JUMA'ATI ELIS SUSANTI.SH</p>
            </div>
        </div>
    </div>
    
 
    <div className="mt-10 pt-4 border-t border-gray-400 text-center">
        <p className="text-sm text-gray-600">
            Dokumen ini diterbitkan secara resmi oleh Kantor Desa Pademawu Timur.
        </p>
    </div>
</footer>
        )}

      </div>
    </div>
  );
}

export default App;