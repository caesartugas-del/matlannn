// ===================================================================
// DATASET MATEMATIKA TINGKAT LANJUT KELAS XII (KALKULUS: LIMIT & TURUNAN)
// Tema: Dark Elegance & Champagne Gold
// 20 Materi Mendalam + Contoh Soal & Pembahasan + 20 Soal Kuis Latihan
// ===================================================================

const KISI_KISI_DATA = [
  {
    id: 1,
    category: "limit-aljabar",
    categoryName: "Limit Fungsi Aljabar",
    title: "Memperkirakan Nilai Limit dari Tabel Fungsi (Pendekatan Numerik)",
    kisi: "memperkirakan nilai limit dari tabel fungsi",
    materi: `
      <p>Secara intuitif, limit fungsi $\\lim_{x \\to c} f(x) = L$ berarti bahwa apabila nilai $x$ bergerak semakin dekat menuju bilangan real $c$ (tetapi $x \\neq c$), maka nilai fungsi $f(x)$ akan bergerak mendekati nilai tunggal $L$.</p>
      <p><strong>Syarat Eksistensi Limit (Teorema Limit Sepihak):</strong></p>
      <ul>
        <li><strong>Limit Kiri:</strong> $\\lim_{x \\to c^-} f(x) = L_1$ (nilai $f(x)$ saat $x$ mendekati $c$ dari sisi kiri, yaitu $x < c$).</li>
        <li><strong>Limit Kanan:</strong> $\\lim_{x \\to c^+} f(x) = L_2$ (nilai $f(x)$ saat $x$ mendekati $c$ dari sisi kanan, yaitu $x > c$).</li>
        <li><strong>Kesimpulan:</strong> $\\lim_{x \\to c} f(x) = L$ ada jika dan hanya jika $\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L$. Jika limit kiri tidak sama dengan limit kanan, maka limit tersebut <em>tidak ada</em>.</li>
      </ul>
    `,
    rumus: "\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L",
    contohSoal: `Diberikan fungsi rasional $f(x) = \\frac{x^2 - 4}{x - 2}$ untuk $x \\neq 2$. Amati data tabel nilai $f(x)$ untuk $x$ di sekitar 2 berikut:
<div style="overflow-x:auto; margin: 0.8rem 0;">
  <table style="width:100%; border-collapse: collapse; text-align:center; font-size:0.9rem;">
    <tr style="border-bottom:1px solid rgba(212,175,55,0.3); background: rgba(255,255,255,0.03);">
      <th style="padding:6px;">$x$ (Kiri)</th><td>1.9</td><td>1.99</td><td>1.999</td><th style="color:#d4af37; padding:6px;">$x \\to 2$</th><td>2.001</td><td>2.01</td><td>2.1</td><th style="padding:6px;">$x$ (Kanan)</th>
    </tr>
    <tr>
      <th style="padding:6px;">$f(x)$</th><td>3.900</td><td>3.990</td><td>3.999</td><th style="color:#d4af37; padding:6px;">?</th><td>4.001</td><td>4.010</td><td>4.100</td><th style="padding:6px;">$f(x)$</th>
    </tr>
  </table>
</div>
Perkirakan nilai dari $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$ berdasarkan data tabel di atas!`,
    pembahasan: `
      <p><strong>Langkah 1: Tinjau Pendekatan dari Kiri ($x \\to 2^-$)</strong><br>
      Saat nilai $x$ meningkat mendekati 2 dari arah kiri ($1.9 \\to 1.99 \\to 1.999$), nilai $f(x)$ bergerak: $3.900 \\to 3.990 \\to 3.999$. Terlihat nilai $f(x)$ semakin mendekati bilangan bulat $4$.<br>
      Maka, limit kiri: $\\lim_{x \\to 2^-} f(x) = 4$.</p>

      <p><strong>Langkah 2: Tinjau Pendekatan dari Kanan ($x \\to 2^+$)</strong><br>
      Saat nilai $x$ menurun mendekati 2 dari arah kanan ($2.1 \\to 2.01 \\to 2.001$), nilai $f(x)$ bergerak: $4.100 \\to 4.010 \\to 4.001$. Terlihat nilai $f(x)$ juga semakin mendekati bilangan bulat $4$.<br>
      Maka, limit kanan: $\\lim_{x \\to 2^+} f(x) = 4$.</p>

      <p><strong>Langkah 3: Menarik Kesimpulan Eksistensi</strong><br>
      Karena limit kiri sama dengan limit kanan, yaitu:
      $$\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) = 4$$
      Maka nilai taksiran limit fungsi tersebut adalah $\\mathbf{4}$.<br>
      <em>(Secara aljabar terbukti: $\\frac{x^2-4}{x-2} = \\frac{(x-2)(x+2)}{x-2} = x + 2 \\implies 2 + 2 = 4$).</em></p>
    `,
    tipsPenting: "Nilai limit adalah nilai yang 'didekati', bukan nilai fungsi di titik tersebut ($f(c)$ bisa jadi tidak terdefinisi seperti bentuk 0/0, namun nilai limitnya tetap ada!)."
  },
  {
    id: 2,
    category: "limit-aljabar",
    categoryName: "Limit Fungsi Aljabar",
    title: "Menghitung Nilai Limit Fungsi dengan Menggunakan Sifat-Sifat Limit",
    kisi: "menghitung nilai limit fungsi dengan menggunakan sifat limit",
    materi: `
      <p>Jika $\\lim_{x \\to c} f(x) = L$ dan $\\lim_{x \\to c} g(x) = M$ dengan $L, M \\in \\mathbb{R}$, serta $k$ konstanta, maka berlaku teorema utama limit:</p>
      <ol>
        <li><strong>Konstanta & Identitas:</strong> $\\lim_{x \\to c} k = k$ dan $\\lim_{x \\to c} x = c$</li>
        <li><strong>Penjumlahan/Pengurangan:</strong> $\\lim_{x \\to c} [f(x) \\pm g(x)] = \\lim_{x \\to c} f(x) \\pm \\lim_{x \\to c} g(x) = L \\pm M$</li>
        <li><strong>Perkalian Skalar:</strong> $\\lim_{x \\to c} [k \\cdot f(x)] = k \\cdot \\lim_{x \\to c} f(x) = k \\cdot L$</li>
        <li><strong>Perkalian Fungsi:</strong> $\\lim_{x \\to c} [f(x) \\cdot g(x)] = [\\lim_{x \\to c} f(x)] \\cdot [\\lim_{x \\to c} g(x)] = L \\cdot M$</li>
        <li><strong>Pembagian Fungsi:</strong> $\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\frac{\\lim_{x \\to c} f(x)}{\\lim_{x \\to c} g(x)} = \\frac{L}{M}$, dengan syarat $M \\neq 0$</li>
        <li><strong>Perpangkatan & Akar:</strong> $\\lim_{x \\to c} [f(x)]^n = [\\lim_{x \\to c} f(x)]^n = L^n$, dan $\\lim_{x \\to c} \\sqrt[n]{f(x)} = \\sqrt[n]{\\lim_{x \\to c} f(x)} = \\sqrt[n]{L}$ (dengan $L > 0$ jika $n$ genap).</li>
      </ol>
    `,
    rumus: "\\lim_{x \\to c} \\left[ \\frac{a[f(x)]^n \\pm b[g(x)]}{\\sqrt{h(x)}} \\right] = \\frac{a \\left[\\lim f(x)\\right]^n \\pm b \\left[\\lim g(x)\\right]}{\\sqrt{\\lim h(x)}}",
    contohSoal: `Diketahui $\\lim_{x \\to 3} f(x) = 4$ dan $\\lim_{x \\to 3} g(x) = -1$. Dengan menggunakan sifat-sifat limit fungsi, tentukan nilai dari:
$$\\lim_{x \\to 3} \\frac{2[f(x)]^2 - 3g(x)}{\\sqrt{f(x) - 5g(x)}}$$`,
    pembahasan: `
      <p><strong>Langkah 1: Uraikan Pembilang menggunakan Sifat Penjumlahan, Skalar, dan Pangkat</strong>
      $$\\begin{aligned}
      \\lim_{x \\to 3} \\left(2[f(x)]^2 - 3g(x)\\right) &= 2\\left[\\lim_{x \\to 3} f(x)\\right]^2 - 3\\left[\\lim_{x \\to 3} g(x)\\right] \\\\
      &= 2(4)^2 - 3(-1) = 2(16) + 3 = 32 + 3 = 35
      \\end{aligned}$$</p>

      <p><strong>Langkah 2: Uraikan Penyebut menggunakan Sifat Akar dan Selisih</strong>
      $$\\begin{aligned}
      \\lim_{x \\to 3} \\sqrt{f(x) - 5g(x)} &= \\sqrt{\\lim_{x \\to 3} f(x) - 5\\lim_{x \\to 3} g(x)} \\\\
      &= \\sqrt{4 - 5(-1)} = \\sqrt{4 + 5} = \\sqrt{9} = 3
      \\end{aligned}$$</p>

      <p><strong>Langkah 3: Terapkan Sifat Pembagian Limit</strong>
      Karena penyebut bernilai $3 \\neq 0$, maka:
      $$\\lim_{x \\to 3} \\frac{2[f(x)]^2 - 3g(x)}{\\sqrt{f(x) - 5g(x)}} = \\frac{35}{3} = 11\\frac{2}{3}$$</p>
    `,
    tipsPenting: "Sifat pembagian hanya boleh digunakan jika nilai limit penyebut tidak sama dengan nol. Jika bernilai nol, fungsi harus dimanipulasi secara aljabar terlebih dahulu."
  },
  {
    id: 3,
    category: "limit-aljabar",
    categoryName: "Limit Fungsi Aljabar",
    title: "Menggunakan Metode Substitusi Langsung pada Limit Aljabar",
    kisi: "menggunakan metode substitusi untuk menghitung nilai limit sebuah fungsi aljabar",
    materi: `
      <p>Metode substitusi langsung adalah langkah pertama dan paling fundamental dalam mengevaluasi limit fungsi aljabar. Untuk fungsi polinomial, rasional, atau akar yang terdefinisi dan kontinu di $x = c$, berlaku:</p>
      $$\\lim_{x \\to c} f(x) = f(c)$$
      <p><strong>Aturan Keputusan Hasil Substitusi $f(c)$:</strong></p>
      <ul>
        <li>Jika menghasilkan bilangan real tertentu $L$ (misal $5, -2, 0, \\frac{3}{4}$), maka $L$ adalah nilai limit akhir.</li>
        <li>Jika menghasilkan bentuk $\\frac{k}{0}$ dengan $k \\neq 0$, limit bernilai $\\infty$ atau $-\\infty$ (tidak ada).</li>
        <li>Jika menghasilkan <em>bentuk tak tentu</em> $\\frac{0}{0}$, maka metode substitusi <strong>gagal</strong> dan wajib dilanjutkan dengan metode faktorisasi, perkalian sekawan, atau dalil L'Hopital.</li>
      </ul>
    `,
    rumus: "\\lim_{x \\to c} f(x) = f(c) \\quad (\\text{jika } f(c) \\text{ terdefinisi dan real})",
    contohSoal: `Hitunglah nilai limit berikut dengan metode substitusi:
$$\\lim_{x \\to -2} \\frac{2x^3 + 5x^2 - 4x + 6}{x^2 - 3x + 2}$$`,
    pembahasan: `
      <p><strong>Langkah 1: Substitusikan nilai $x = -2$ langsung ke fungsi</strong><br>
      Substitusi ke bagian pembilang:
      $$P(-2) = 2(-2)^3 + 5(-2)^2 - 4(-2) + 6 = 2(-8) + 5(4) + 8 + 6 = -16 + 20 + 8 + 6 = 18$$</p>

      <p>Substitusi ke bagian penyebut:
      $$Q(-2) = (-2)^2 - 3(-2) + 2 = 4 + 6 + 2 = 12$$</p>

      <p><strong>Langkah 2: Evaluasi hasil bagi</strong><br>
      Karena $Q(-2) = 12 \\neq 0$, maka limit fungsi ini terdefinisi secara langsung:
      $$\\lim_{x \\to -2} \\frac{2x^3 + 5x^2 - 4x + 6}{x^2 - 3x + 2} = \\frac{18}{12} = \\frac{3}{2}$$</p>
    `,
    tipsPenting: "Selalu lakukan uji substitusi langsung terlebih dahulu sebelum menghabiskan waktu memfaktorkan atau merasionalkan. Seringkali soal ujian hanya memerlukan substitusi langsung sederhana!"
  },
  {
    id: 4,
    category: "limit-aljabar",
    categoryName: "Limit Fungsi Aljabar",
    title: "Menggunakan Metode Faktorisasi untuk Limit Bentuk Tak Tentu 0/0",
    kisi: "menggunakan metode faktorisasi untuk menentukan nilai limit sebuah fungsi aljabar",
    materi: `
      <p>Ketika substitusi langsung menghasilkan bentuk tak tentu $\\left[\\frac{0}{0}\\right]$, menurut <em>Teorema Faktor</em>, baik pembilang maupun penyebut pasti memiliki faktor persekutuan $(x - c)$ yang menyebabkan nilai nol tersebut.</p>
      <p><strong>Bentuk Faktorisasi yang Sering Digunakan di Ujian:</strong></p>
      <ul>
        <li>Selisih kuadrat: $a^2 - b^2 = (a - b)(a + b)$</li>
        <li>Trinomial kuadrat: $ax^2 + bx + c = \\frac{1}{a}(ax + p)(ax + q)$ di mana $p+q=b$ dan $p \\cdot q = ac$</li>
        <li>Selisih & jumlah kubik: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ dan $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$</li>
      </ul>
      <p>Setelah faktor pembuat nol $(x - c)$ dieliminasi (dicoret), substitusikan kembali $x = c$.</p>
    `,
    rumus: "\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{(x - c) \\cdot P(x)}{(x - c) \\cdot Q(x)} = \\lim_{x \\to c} \\frac{P(x)}{Q(x)} = \\frac{P(c)}{Q(c)}",
    contohSoal: `Tentukan nilai limit dari:
$$\\lim_{x \\to 3} \\frac{2x^2 - 5x - 3}{x^2 - 9}$$`,
    pembahasan: `
      <p><strong>Langkah 1: Uji Substitusi Langsung</strong><br>
      Pembilang: $2(3)^2 - 5(3) - 3 = 18 - 15 - 3 = 0$<br>
      Penyebut: $3^2 - 9 = 9 - 9 = 0$<br>
      Didapatkan bentuk tak tentu $\\left[\\frac{0}{0}\\right]$. Diperlukan faktorisasi.</p>

      <p><strong>Langkah 2: Faktorkan Pembilang dan Penyebut</strong><br>
      Pembilang: $2x^2 - 5x - 3 = (2x + 1)(x - 3)$<br>
      Penyebut: $x^2 - 9 = (x - 3)(x + 3)$</p>

      <p><strong>Langkah 3: Eliminasi Faktor Pembuat Nol $(x - 3)$ dan Substitusi</strong>
      $$\\begin{aligned}
      \\lim_{x \\to 3} \\frac{2x^2 - 5x - 3}{x^2 - 9} &= \\lim_{x \\to 3} \\frac{(2x + 1)(x - 3)}{(x + 3)(x - 3)} \\\\
      &= \\lim_{x \\to 3} \\frac{2x + 1}{x + 3} \\\\
      &= \\frac{2(3) + 1}{3 + 3} = \\frac{6 + 1}{6} = \\mathbf{\\frac{7}{6}}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Jika $x \\to c$ menghasilkan 0/0, maka pastilah $(x - c)$ adalah salah satu faktornya. Gunakan fakta ini sebagai panduan cepat saat memfaktorkan bentuk kuadrat yang rumit."
  },
  {
    id: 5,
    category: "limit-aljabar",
    categoryName: "Limit Fungsi Aljabar",
    title: "Menggunakan Metode Merasionalkan Bentuk Akar (Perkalian Sekawan)",
    kisi: "menggunakan metode merasionalkan bentuk akar untuk menentukan nilai limit fungsi aljabar",
    materi: `
      <p>Jika substitusi menghasilkan $\\left[\\frac{0}{0}\\right]$ dan salah satu atau kedua suku memuat bentuk akar kuadrat, kita kalikan pembilang dan penyebut dengan <strong>bentuk sekawannya</strong> (*conjugate*).</p>
      <p><strong>Prinsip Perkalian Sekawan:</strong></p>
      $$(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B$$
      $$(A - \\sqrt{B})(A + \\sqrt{B}) = A^2 - B$$
      <p>Perkalian sekawan ini akan membebaskan suku-suku di dalam akar dari bentuk radikal sehingga pembuat nol $(x - c)$ muncul dan dapat dicoret.</p>
    `,
    rumus: "\\lim_{x \\to c} \\frac{f(x)}{\\sqrt{g(x)} - \\sqrt{h(x)}} \\times \\frac{\\sqrt{g(x)} + \\sqrt{h(x)}}{\\sqrt{g(x)} + \\sqrt{h(x)}}",
    contohSoal: `Tentukan nilai dari limit fungsi aljabar bentuk akar berikut:
$$\\lim_{x \\to 2} \\frac{x - 2}{\\sqrt{3x - 2} - 2}$$`,
    pembahasan: `
      <p><strong>Langkah 1: Uji Substitusi</strong><br>
      Pembilang: $2 - 2 = 0$<br>
      Penyebut: $\\sqrt{3(2) - 2} - 2 = \\sqrt{4} - 2 = 2 - 2 = 0$ $\\implies \\left[\\frac{0}{0}\\right]$.</p>

      <p><strong>Langkah 2: Kalikan dengan Bentuk Sekawan Penyebut</strong><br>
      Bentuk sekawan dari $(\\sqrt{3x - 2} - 2)$ adalah $(\\sqrt{3x - 2} + 2)$.
      $$\\begin{aligned}
      \\lim_{x \\to 2} \\frac{x - 2}{\\sqrt{3x - 2} - 2} &= \\lim_{x \\to 2} \\left[ \\frac{x - 2}{\\sqrt{3x - 2} - 2} \\cdot \\frac{\\sqrt{3x - 2} + 2}{\\sqrt{3x - 2} + 2} \\right] \\\\
      &= \\lim_{x \\to 2} \\frac{(x - 2)(\\sqrt{3x - 2} + 2)}{(3x - 2) - (2)^2} \\\\
      &= \\lim_{x \\to 2} \\frac{(x - 2)(\\sqrt{3x - 2} + 2)}{3x - 2 - 4} \\\\
      &= \\lim_{x \\to 2} \\frac{(x - 2)(\\sqrt{3x - 2} + 2)}{3x - 6}
      \\end{aligned}$$</p>

      <p><strong>Langkah 3: Faktorkan Penyebut dan Coret Faktor Pembuat Nol</strong>
      $$\\begin{aligned}
      &= \\lim_{x \\to 2} \\frac{(x - 2)(\\sqrt{3x - 2} + 2)}{3(x - 2)} \\\\
      &= \\lim_{x \\to 2} \\frac{\\sqrt{3x - 2} + 2}{3} = \\frac{\\sqrt{3(2) - 2} + 2}{3} = \\frac{2 + 2}{3} = \\mathbf{\\frac{4}{3}}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Jangan terburu-buru mengalikan bagian pembilang dengan sekawan! Biarkan pembilang dalam bentuk faktor $(x - 2)(\\sqrt{\\dots} + 2)$ agar faktor $(x - 2)$ mudah dicoret dengan penyebut."
  },
  {
    id: 6,
    category: "limit-takhingga",
    categoryName: "Limit di Ketakhinggaan",
    title: "Metode Substitusi untuk Menentukan Nilai Limit di Ketakhinggaan",
    kisi: "menggunakan metode substitusi untuk menentukan nilai limit di ketakhinggaan",
    materi: `
      <p>Limit di ketakhinggaan mengamati kecenderungan nilai $f(x)$ ketika nilai variabel bebas $x$ membesar tanpa batas ($x \\to \\infty$) atau mengecil tanpa batas ($x \\to -\\infty$).</p>
      <p><strong>Teorema Dasar Ketakhinggaan:</strong></p>
      <ul>
        <li>Untuk setiap bilangan rasional $n > 0$ dan konstanta $k$:
        $$\\lim_{x \\to \\infty} \\frac{k}{x^n} = 0 \\quad \\text{dan} \\quad \\lim_{x \\to -\\infty} \\frac{k}{x^n} = 0$$</li>
        <li>Jika fungsi tidak menghasilkan bentuk tak tentu (seperti $\\infty - \\infty$ atau $\\frac{\\infty}{\\infty}$), kita dapat langsung mengevaluasi nilai limitnya dengan sifat aljabar limit dan teorema dasar di atas.</li>
      </ul>
    `,
    rumus: "\\lim_{x \\to \\infty} \\left[ c \\pm \\frac{a}{x} \\pm \\frac{b}{x^2} \\right] = c \\pm 0 \\pm 0 = c",
    contohSoal: `Tentukan nilai limit fungsi di ketakhinggaan berikut menggunakan sifat dasar dan substitusi limit tak hingga:
$$\\lim_{x \\to \\infty} \\left( 7 - \\frac{6}{x} + \\frac{4}{x^2} \\right) \\left( 2 + \\frac{5}{x^3} \\right)$$`,
    pembahasan: `
      <p><strong>Langkah 1: Terapkan Sifat Perkalian Limit</strong>
      $$\\lim_{x \\to \\infty} \\left( 7 - \\frac{6}{x} + \\frac{4}{x^2} \\right) \\left( 2 + \\frac{5}{x^3} \\right) = \\left[ \\lim_{x \\to \\infty} \\left( 7 - \\frac{6}{x} + \\frac{4}{x^2} \\right) \\right] \\cdot \\left[ \\lim_{x \\to \\infty} \\left( 2 + \\frac{5}{x^3} \\right) \\right]$$</p>

      <p><strong>Langkah 2: Evaluasi Tiap Komponen menggunakan Teorema $\\lim_{x \\to \\infty} \\frac{k}{x^n} = 0$</strong><br>
      Komponen pertama:
      $$\\lim_{x \\to \\infty} 7 - \\lim_{x \\to \\infty} \\frac{6}{x} + \\lim_{x \\to \\infty} \\frac{4}{x^2} = 7 - 0 + 0 = 7$$
      Komponen kedua:
      $$\\lim_{x \\to \\infty} 2 + \\lim_{x \\to \\infty} \\frac{5}{x^3} = 2 + 0 = 2$$</p>

      <p><strong>Langkah 3: Hitung Hasil Akhir</strong>
      $$\\text{Nilai Limit} = 7 \\cdot 2 = \\mathbf{14}$$</p>
    `,
    tipsPenting: "Setiap suku berderajat penyebut yang lebih tinggi dari pembilang akan menuju 0 ketika $x \\to \\infty$. Ingat: bilangan berhingga dibagi bilangan yang membesar tanpa batas adalah mendekati 0."
  },
  {
    id: 7,
    category: "limit-takhingga",
    categoryName: "Limit di Ketakhinggaan",
    title: "Menentukan Nilai Limit Fungsi Rasional di Ketakhinggaan",
    kisi: "Menentukan nilai limit sebuah fungsi rasional   di ketakhinggaan.",
    materi: `
      <p>Bentuk umum limit fungsi rasional di ketakhinggaan adalah:
      $$\\lim_{x \\to \\infty} \\frac{f(x)}{g(x)} = \\lim_{x \\to \\infty} \\frac{a_n x^n + a_{n-1} x^{n-1} + \\dots + a_0}{b_m x^m + b_{m-1} x^{m-1} + \\dots + b_0}$$
      dengan $n$ adalah pangkat tertinggi pembilang dan $m$ adalah pangkat tertinggi penyebut.</p>

      <p><strong>Tiga Aturan Utama Perbandingan Derajat ($n$ vs $m$):</strong></p>
      <ol>
        <li><strong>Jika $n = m$ (Derajat Sama):</strong> Nilai limit sama dengan rasio koefisien pangkat tertingginya:
        $$\\lim_{x \\to \\infty} \\frac{f(x)}{g(x)} = \\frac{a_n}{b_m}$$</li>
        <li><strong>Jika $n < m$ (Derajat Pembilang Lebih Kecil):</strong> Nilai limit selalu sama dengan $\\mathbf{0}$.</li>
        <li><strong>Jika $n > m$ (Derajat Pembilang Lebih Besar):</strong> Nilai limit bernilai $\\mathbf{+\\infty}$ atau $\\mathbf{-\\infty}$ (tidak ada limit terhingga).</li>
      </ol>
    `,
    rumus: "\\lim_{x \\to \\infty} \\frac{a x^n + \\dots}{b x^m + \\dots} = \\begin{cases} \\frac{a}{b}, & \\text{jika } n = m \\\\ 0, & \\text{jika } n < m \\\\ \\pm\\infty, & \\text{jika } n > m \\end{cases}",
    contohSoal: `Tentukan nilai dari:
$$\\lim_{x \\to \\infty} \\frac{(3x - 2)(4x + 1)}{(2x - 1)^2}$$`,
    pembahasan: `
      <p><strong>Langkah 1: Identifikasi Suku dengan Pangkat Tertinggi</strong><br>
      Pada pembilang: $(3x - 2)(4x + 1) = 12x^2 + 3x - 8x - 2 = 12x^2 - 5x - 2$.<br>
      Suku berderajat tertinggi pembilang adalah $12x^2$ (derajat $n = 2$).</p>

      <p>Pada penyebut: $(2x - 1)^2 = 4x^2 - 4x + 1$.<br>
      Suku berderajat tertinggi penyebut adalah $4x^2$ (derajat $m = 2$).</p>

      <p><strong>Langkah 2: Terapkan Aturan Derajat ($n = m = 2$)</strong><br>
      Karena pangkat tertinggi pembilang sama dengan pangkat tertinggi penyebut, bagi seluruh suku dengan $x^2$:
      $$\\begin{aligned}
      \\lim_{x \\to \\infty} \\frac{12x^2 - 5x - 2}{4x^2 - 4x + 1} &= \\lim_{x \\to \\infty} \\frac{12 - \\frac{5}{x} - \\frac{2}{x^2}}{4 - \\frac{4}{x} + \\frac{1}{x^2}} \\\\
      &= \\frac{12 - 0 - 0}{4 - 0 + 0} = \\frac{12}{4} = \\mathbf{3}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Trik Cepat Ujian: Cukup kalikan koefisien variabel berpangkat tertinggi pada setiap faktor tanpa perlu menjabarkan seluruh perkalian polinomial!"
  },
  {
    id: 8,
    category: "limit-takhingga",
    categoryName: "Limit di Ketakhinggaan",
    title: "Menentukan Nilai Limit Fungsi Irrasional di Ketakhinggaan (Bentuk Akar)",
    kisi: "menentukan nilai limit fungsi irrasional di ketakhinggan",
    materi: `
      <p>Bentuk limit tak hingga selisih bentuk akar kuadrat:
      $$\\lim_{x \\to \\infty} \\left( \\sqrt{a x^2 + b x + c} - \\sqrt{p x^2 + q x + r} \\right)$$
      menghasilkan bentuk tak tentu $[\\infty - \\infty]$.</p>

      <p><strong>Teorema Nilai Limit Bentuk Akar Kuadrat:</strong></p>
      <ul>
        <li><strong>Jika $a = p$:</strong>
        $$\\lim_{x \\to \\infty} \\left( \\sqrt{a x^2 + b x + c} - \\sqrt{a x^2 + q x + r} \\right) = \\mathbf{\\frac{b - q}{2\\sqrt{a}}}$$</li>
        <li><strong>Jika $a > p$:</strong> Nilai limit $= \\mathbf{+\\infty}$</li>
        <li><strong>Jika $a < p$:</strong> Nilai limit $= \\mathbf{-\\infty}$</li>
      </ul>
      <p><em>Catatan:</em> Jika salah satu suku bukan berbentuk akar (misal $- (px + q)$), ubah terlebih dahulu ke bentuk akar dengan menguadratkannya di dalam tanda akar: $(px + q) = \\sqrt{(px + q)^2} = \\sqrt{p^2 x^2 + 2pq x + q^2}$.</p>
    `,
    rumus: "\\lim_{x \\to \\infty} \\left( \\sqrt{a x^2 + b x + c} - \\sqrt{a x^2 + q x + r} \\right) = \\frac{b - q}{2\\sqrt{a}} \\quad (\\text{jika } a = p)",
    contohSoal: `Tentukan nilai dari limit bentuk akar berikut:
$$\\lim_{x \\to \\infty} \\left( \\sqrt{4x^2 + 12x - 7} - (2x - 3) \\right)$$`,
    pembahasan: `
      <p><strong>Langkah 1: Bentuk Suku Non-Akar Menjadi Bentuk Akar Utuh</strong><br>
      Perhatikan tanda minus kelompok suku:
      $$\\sqrt{4x^2 + 12x - 7} - (2x - 3)$$
      Ubah $(2x - 3)$ menjadi $\\sqrt{(2x - 3)^2} = \\sqrt{4x^2 - 12x + 9}$.</p>

      <p>Sehingga soal menjadi:
      $$\\lim_{x \\to \\infty} \\left( \\sqrt{4x^2 + 12x - 7} - \\sqrt{4x^2 - 12x + 9} \\right)$$</p>

      <p><strong>Langkah 2: Identifikasi Koefisien</strong><br>
      Dari rumus $\\lim_{x \\to \\infty} \\left(\\sqrt{ax^2 + bx + c} - \\sqrt{px^2 + qx + r}\\right)$:
      <ul>
        <li>$a = 4$ dan $p = 4$ (karena $a = p = 4$, rumus cepat berlaku)</li>
        <li>$b = 12$</li>
        <li>$q = -12$</li>
      </ul></p>

      <p><strong>Langkah 3: Terapkan Rumus $\\frac{b - q}{2\\sqrt{a}}$</strong>
      $$\\text{Nilai Limit} = \\frac{12 - (-12)}{2\\sqrt{4}} = \\frac{12 + 12}{2(2)} = \\frac{24}{4} = \\mathbf{6}$$</p>
    `,
    tipsPenting: "Waspadai tanda minus sebelum kurung! $-(2x - 3) = -2x + 3$. Jika dimasukkan ke dalam kurung menjadi $-(2x - 3)$, maka yang dikuadratkan adalah $(2x - 3)$, menghasilkan $4x^2 - 12x + 9$."
  },
  {
    id: 9,
    category: "limit-trigonometri",
    categoryName: "Limit Fungsi Trigonometri",
    title: "Menentukan Nilai Limit Trigonometri dengan Metode Kedua (Teorema Dasar)",
    kisi: "menentukan nilai limit fungsi trigonometri dengan menggunakan metode kedua",
    materi: `
      <p>Dalam kurikulum matematika lanjut, 'Metode Pertama' adalah substitusi langsung. Jika substitusi menghasilkan $\\left[\\frac{0}{0}\\right]$, maka digunakan <strong>'Metode Kedua' yaitu Teorema Dasar Limit Trigonometri</strong>.</p>
      <p><strong>Teorema Dasar Limit Trigonometri ($x \\to 0$):</strong></p>
      $$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\quad \\text{dan} \\quad \\lim_{x \\to 0} \\frac{\\tan x}{x} = 1$$
      <p><strong>Perluasan Rumus Khusus:</strong></p>
      <ol>
        <li>$\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\frac{a}{b}$ dan $\\lim_{x \\to 0} \\frac{ax}{\\sin bx} = \\frac{a}{b}$</li>
        <li>$\\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}$ dan $\\lim_{x \\to 0} \\frac{ax}{\\tan bx} = \\frac{a}{b}$</li>
        <li>$\\lim_{x \\to 0} \\frac{\\sin ax}{\\tan bx} = \\frac{a}{b}$ dan $\\lim_{x \\to 0} \\frac{\\tan ax}{\\sin bx} = \\frac{a}{b}$</li>
      </ol>
      <p><em>Ingat:</em> Rumus dasar ini hanya berlaku untuk fungsi sinus ($\\sin$) dan tangen ($\\tan$). Untuk fungsi kosinus ($\\cos 0 = 1$), nilainya terdefinisi langsung dan bukan pembuat nol pada suku tunggal.</p>
    `,
    rumus: "\\lim_{x \\to 0} \\frac{\\sin ax}{\\tan bx} = \\frac{a}{b}, \\quad \\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}",
    contohSoal: `Hitunglah nilai dari:
$$\\lim_{x \\to 0} \\frac{\\sin 6x \\cdot \\tan 4x}{2x \\cdot \\sin 3x}$$`,
    pembahasan: `
      <p><strong>Langkah 1: Pisahkan Komponen Perkalian</strong><br>
      Bentuk di atas dapat dipisahkan menjadi perkalian dua pasang rasio trigonometri dasar:
      $$\\lim_{x \\to 0} \\left( \\frac{\\sin 6x}{2x} \\cdot \\frac{\\tan 4x}{\\sin 3x} \\right) = \\left[ \\lim_{x \\to 0} \\frac{\\sin 6x}{2x} \\right] \\cdot \\left[ \\lim_{x \\to 0} \\frac{\\tan 4x}{\\sin 3x} \\right]$$</p>

      <p><strong>Langkah 2: Terapkan Teorema Dasar pada Masing-Masing Bagian</strong>
      $$\\lim_{x \\to 0} \\frac{\\sin 6x}{2x} = \\frac{6}{2} = 3$$
      $$\\lim_{x \\to 0} \\frac{\\tan 4x}{\\sin 3x} = \\frac{4}{3}$$</p>

      <p><strong>Langkah 3: Hitung Hasil Kali</strong>
      $$\\text{Nilai Limit} = 3 \\cdot \\frac{4}{3} = \\mathbf{4}$$</p>
    `,
    tipsPenting: "Hanya fungsi sin dan tan yang koefisien sudutnya dapat langsung diambil rasio pembagiannya saat $x \\to 0$. Kosinus $\\cos 0 = 1$ tidak boleh dicoret koefisiennya!"
  },
  {
    id: 10,
    category: "limit-trigonometri",
    categoryName: "Limit Fungsi Trigonometri",
    title: "Menentukan Limit Fungsi Trigonometri dengan Mengubah Bentuk (Identitas)",
    kisi: "menentukan limit fungsi trigonometri dengan mengubah bentuk",
    materi: `
      <p>Jika dalam limit trigonometri terdapat fungsi $\\cos$ yang menghasilkan pembuat nol (seperti $1 - \\cos ax$), fungsi tersebut wajib diubah terlebih dahulu menggunakan identitas trigonometri sebelum teorema dasar dapat diterapkan.</p>
      <p><strong>Identitas Trigonometri Krusial untuk Ujian Limit:</strong></p>
      <ol>
        <li><strong>Sudut Rangkap Kosinus:</strong>
        $$\\cos 2A = 1 - 2\\sin^2 A \\iff \\mathbf{1 - \\cos ax = 2\\sin^2\\left(\\frac{a}{2}x\\right)}$$</li>
        <li><strong>Selisih Kosinus:</strong>
        $$\\cos A - \\cos B = -2\\sin\\left(\\frac{A + B}{2}\\right)\\sin\\left(\\frac{A - B}{2}\\right)$$</li>
        <li><strong>Identitas Pythagoras:</strong> $\\sin^2 x + \\cos^2 x = 1 \\implies 1 - \\cos^2 x = \\sin^2 x$</li>
      </ol>
    `,
    rumus: "1 - \\cos(ax) = 2\\sin^2\\left(\\frac{a}{2}x\\right)",
    contohSoal: `Tentukan nilai dari:
$$\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x \\cdot \\tan 2x}$$`,
    pembahasan: `
      <p><strong>Langkah 1: Uji Substitusi Langsung</strong><br>
      Pembilang: $1 - \\cos 0 = 1 - 1 = 0$<br>
      Penyebut: $0 \\cdot \\tan 0 = 0$ $\\implies \\left[\\frac{0}{0}\\right]$.</p>

      <p><strong>Langkah 2: Ubah Bentuk Pembilang menggunakan Identitas $1 - \\cos ax = 2\\sin^2(\\frac{a}{2}x)$</strong><br>
      Untuk $a = 4$:
      $$1 - \\cos 4x = 2\\sin^2\\left(\\frac{4}{2}x\\right) = 2\\sin^2(2x) = 2 \\cdot \\sin(2x) \\cdot \\sin(2x)$$</p>

      <p><strong>Langkah 3: Pasangkan dengan Penyebut dan Selesaikan</strong>
      $$\\begin{aligned}
      \\lim_{x \\to 0} \\frac{2 \\sin(2x) \\sin(2x)}{x \\cdot \\tan(2x)} &= 2 \\cdot \\left[ \\lim_{x \\to 0} \\frac{\\sin(2x)}{x} \\right] \\cdot \\left[ \\lim_{x \\to 0} \\frac{\\sin(2x)}{\\tan(2x)} \\right] \\\\
      &= 2 \\cdot \\left( \\frac{2}{1} \\right) \\cdot \\left( \\frac{2}{2} \\right) \\\\
      &= 2 \\cdot 2 \\cdot 1 = \\mathbf{4}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Ingat rumus cepat: $\\lim_{x \\to 0} \\frac{1 - \\cos ax}{x^2} = \\frac{a^2}{2}$. Contoh di atas: $\\frac{1 - \\cos 4x}{x \\tan 2x} = \\frac{4^2 / 2}{1 \\cdot 2} = \\frac{8}{2} = 4$."
  },
  {
    id: 11,
    category: "limit-trigonometri",
    categoryName: "Limit Fungsi Trigonometri",
    title: "Menentukan Limit Fungsi Trigonometri di Ketakhinggaan",
    kisi: "menentukan limit fungsi trigonometri di ketakhinggaan",
    materi: `
      <p>Limit trigonometri di ketakhinggaan ($x \\to \\infty$) biasanya memuat variabel $x$ pada penyebut di dalam sudut trigonometri, seperti $\\sin\\left(\\frac{1}{x}\\right)$ atau $\\tan\\left(\\frac{a}{x}\\right)$.</p>
      <p><strong>Metode Pemisalan (Substitusi Variabel Baru):</strong></p>
      <ul>
        <li>Misalkan: $\\mathbf{y = \\frac{1}{x}}$, sehingga $\\mathbf{x = \\frac{1}{y}}$</li>
        <li>Ketika $x \\to \\infty$, maka $y \\to \\frac{1}{\\infty} = 0$</li>
      </ul>
      <p>Dengan substitusi ini, limit di ketakhinggaan diubah menjadi limit trigonometri mendekati 0 yang dapat diselesaikan dengan Teorema Dasar.</p>
    `,
    rumus: "\\lim_{x \\to \\infty} x \\cdot \\sin\\left(\\frac{a}{x}\\right) \\xrightarrow{y = \\frac{1}{x}} \\lim_{y \\to 0} \\frac{\\sin(ay)}{y} = a",
    contohSoal: `Tentukan nilai dari:
$$\\lim_{x \\to \\infty} 3x \\cdot \\tan\\left(\\frac{4}{x}\\right)$$`,
    pembahasan: `
      <p><strong>Langkah 1: Lakukan Pemisalan Variabel</strong><br>
      Misalkan $y = \\frac{1}{x}$.<br>
      Maka $x = \\frac{1}{y}$, dan ketika $x \\to \\infty$, diperoleh $y \\to 0$.</p>

      <p><strong>Langkah 2: Substitusi ke Persamaan Limit</strong>
      $$\\begin{aligned}
      \\lim_{x \\to \\infty} 3x \\cdot \\tan\\left(\\frac{4}{x}\\right) &= \\lim_{y \\to 0} 3\\left(\\frac{1}{y}\\right) \\cdot \\tan(4y) \\\\
      &= \\lim_{y \\to 0} \\frac{3 \\tan(4y)}{y} \\\\
      &= 3 \\cdot \\lim_{y \\to 0} \\frac{\\tan(4y)}{y}
      \\end{aligned}$$</p>

      <p><strong>Langkah 3: Terapkan Teorema Dasar Limit Trigonometri</strong>
      $$\\lim_{y \\to 0} \\frac{\\tan(4y)}{y} = \\frac{4}{1} = 4$$
      Maka:
      $$\\text{Nilai Limit} = 3 \\cdot 4 = \\mathbf{12}$$</p>
    `,
    tipsPenting: "Bentuk $x \\cdot \\sin\\left(\\frac{a}{x}\\right)$ atau $x \\cdot \\tan\\left(\\frac{a}{x}\\right)$ saat $x \\to \\infty$ hasilnya langsung sama dengan $a$."
  },
  {
    id: 12,
    category: "turunan-aljabar",
    categoryName: "Aplikasi & Konsep Turunan",
    title: "Menentukan Kecepatan dan Posisi Benda pada Waktu Tertentu (Kinematika)",
    kisi: "menentukan kecepatan dan posisi benda pada waktu tertentu (t)",
    materi: `
      <p>Dalam kalkulus dan fisika kinematika, turunan pertama dari fungsi posisi $s(t)$ terhadap waktu $t$ menyatakan laju perubahan sesaat posisi, yaitu <strong>kecepatan sesaat $v(t)$</strong>.</p>
      <p><strong>Hubungan Kinematika Diferensial:</strong></p>
      <ul>
        <li><strong>Fungsi Posisi:</strong> $s(t)$ (jarak dari titik acuan pada saat $t$)</li>
        <li><strong>Fungsi Kecepatan:</strong> $v(t) = s'(t) = \\frac{ds}{dt}$</li>
        <li><strong>Fungsi Percepatan:</strong> $a(t) = v'(t) = s''(t) = \\frac{d^2s}{dt^2}$</li>
        <li><strong>Kondisi Benda Diam / Berbalik Arah:</strong> Terjadi saat kecepatan sesaat sama dengan nol ($v(t) = 0$).</li>
      </ul>
    `,
    rumus: "v(t) = s'(t) = \\frac{ds}{dt}, \\quad a(t) = v'(t) = s''(t)",
    contohSoal: `Sebuah partikel bergerak sepanjang garis lurus dengan persamaan posisi:
$$s(t) = 2t^3 - 9t^2 + 12t + 4$$
(dalam satuan meter, $t$ dalam detik). Tentukan:
<ol type="a">
  <li>Kecepatan partikel pada saat $t = 3$ detik.</li>
  <li>Posisi partikel saat kecepatannya sama dengan nol ($v(t) = 0$) untuk $t > 1$.</li>
</ol>`,
    pembahasan: `
      <p><strong>Penyelesaian Bagian (a):</strong><br>
      Turunkan fungsi posisi $s(t)$ terhadap $t$ untuk mendapatkan rumus kecepatan $v(t)$:
      $$v(t) = s'(t) = \\frac{d}{dt}(2t^3 - 9t^2 + 12t + 4) = 6t^2 - 18t + 12$$
      Substitusikan $t = 3$:
      $$v(3) = 6(3)^2 - 18(3) + 12 = 6(9) - 54 + 12 = 54 - 54 + 12 = \\mathbf{12\\text{ m/s}}$$</p>

      <p><strong>Penyelesaian Bagian (b):</strong><br>
      Cari nilai $t$ saat kecepatan bernilai nol ($v(t) = 0$):
      $$6t^2 - 18t + 12 = 0$$
      Bagi kedua ruas dengan 6:
      $$t^2 - 3t + 2 = 0 \\implies (t - 1)(t - 2) = 0$$
      Diperoleh $t = 1$ atau $t = 2$. Karena disyaratkan $t > 1$, kita pilih $\\mathbf{t = 2\\text{ s}}$.<br>
      Substitusikan $t = 2$ ke fungsi posisi $s(t)$:
      $$s(2) = 2(2)^3 - 9(2)^2 + 12(2) + 4 = 2(8) - 9(4) + 24 + 4 = 16 - 36 + 28 = \\mathbf{8\\text{ meter}}$$</p>
    `,
    tipsPenting: "Perhatikan satuan dan besaran yang diminta! Jika ditanya kecepatan, cari $v(t) = s'(t)$. Jika ditanya posisi, nilainya dimasukkan kembali ke fungsi awal $s(t)$."
  },
  {
    id: 13,
    category: "turunan-aljabar",
    categoryName: "Turunan Fungsi Aljabar",
    title: "Menentukan Turunan Pertama dari Fungsi Polinomial",
    kisi: "menentukan turunan pertama dari fungsi polynomial",
    materi: `
      <p>Fungsi polinomial adalah kombinasi linear dari suku-suku berpangkat bulat positif. Turunan fungsi polinomial menggunakan aturan dasar turunan pangkat (Power Rule) dan sifat kelinearan turunan.</p>
      <p><strong>Aturan Dasar Turunan Aljabar:</strong></p>
      <ul>
        <li>Konstanta: $\\frac{d}{dx}(c) = 0$</li>
        <li>Variabel linear: $\\frac{d}{dx}(ax) = a$</li>
        <li>Aturan Pangkat: $\\frac{d}{dx}(ax^n) = a \\cdot n \\cdot x^{n - 1}$</li>
        <li>Penjumlahan & Pengurangan: $\\frac{d}{dx}[u(x) \\pm v(x)] = u'(x) \\pm v'(x)$</li>
      </ul>
    `,
    rumus: "f(x) = a x^n \\implies f'(x) = a \\cdot n \\cdot x^{n-1}",
    contohSoal: `Diketahui fungsi polinomial:
$$f(x) = \\frac{3}{4}x^4 - 2x^3 + 5x^2 - 7x + 10$$
Tentukan rumus turunan pertama $f'(x)$ dan hitung nilai dari $f'(2)$!`,
    pembahasan: `
      <p><strong>Langkah 1: Terapkan Aturan Pangkat pada Setiap Suku</strong>
      $$\\begin{aligned}
      f'(x) &= \\frac{d}{dx}\\left(\\frac{3}{4}x^4\\right) - \\frac{d}{dx}(2x^3) + \\frac{d}{dx}(5x^2) - \\frac{d}{dx}(7x) + \\frac{d}{dx}(10) \\\\
      &= \\left(\\frac{3}{4} \\cdot 4 \\cdot x^{4-1}\\right) - (2 \\cdot 3 \\cdot x^{3-1}) + (5 \\cdot 2 \\cdot x^{2-1}) - 7 + 0 \\\\
      &= 3x^3 - 6x^2 + 10x - 7
      \\end{aligned}$$</p>

      <p><strong>Langkah 2: Hitung Nilai Turunan pada Titik $x = 2$</strong>
      $$\\begin{aligned}
      f'(2) &= 3(2)^3 - 6(2)^2 + 10(2) - 7 \\\\
      &= 3(8) - 6(4) + 20 - 7 \\\\
      &= 24 - 24 + 20 - 7 = \\mathbf{13}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Turunan dari konstanta selalu 0. Ingat untuk menurunkan pangkat sebesar satu ($n - 1$) dan mengalikan koefisien lama dengan pangkat lama $n$."
  },
  {
    id: 14,
    category: "turunan-aljabar",
    categoryName: "Turunan Fungsi Aljabar",
    title: "Menentukan Turunan Pertama Fungsi Aljabar Bentuk f(x) = [u(x)]^n (Aturan Rantai)",
    kisi: "menentukan turunan pertama dari fungsi aljabar bentuk f(x)=[u(x)]^n",
    materi: `
      <p>Ketika suatu fungsi aljabar berada di dalam pemangkatan $f(x) = [u(x)]^n$, kita tidak perlu menjabarkan perpangkatannya yang panjang. Kita menggunakan <strong>Aturan Rantai (Chain Rule)</strong>.</p>
      <p><strong>Langkah Aturan Rantai:</strong></p>
      <ol>
        <li>Turunkan fungsi luar terhadap fungsi dalam: $n \\cdot [u(x)]^{n-1}$</li>
        <li>Kalikan dengan turunan dari fungsi dalamnya: $u'(x)$</li>
      </ol>
      <p>Bentuk akar juga diselesaikan dengan aturan ini dengan mengubah bentuk radikal menjadi pangkat pecahan: $\\sqrt[m]{[u(x)]^p} = [u(x)]^{p/m}$. Khususnya: $\\frac{d}{dx}\\sqrt{u(x)} = \\frac{u'(x)}{2\\sqrt{u(x)}}$.</p>
    `,
    rumus: "f(x) = [u(x)]^n \\implies f'(x) = n \\cdot [u(x)]^{n-1} \\cdot u'(x)",
    contohSoal: `Tentukan turunan pertama dari fungsi:
$$f(x) = (3x^2 - 5x + 2)^4$$`,
    pembahasan: `
      <p><strong>Langkah 1: Identifikasi Fungsi Dalam $u(x)$ dan Pangkat $n$</strong><br>
      Fungsi dalam: $u(x) = 3x^2 - 5x + 2$<br>
      Pangkat luar: $n = 4$</p>

      <p><strong>Langkah 2: Tentukan Turunan Fungsi Dalam $u'(x)$</strong>
      $$u'(x) = \\frac{d}{dx}(3x^2 - 5x + 2) = 6x - 5$$</p>

      <p><strong>Langkah 3: Terapkan Aturan Rantai $f'(x) = n \\cdot [u(x)]^{n-1} \\cdot u'(x)$</strong>
      $$\\begin{aligned}
      f'(x) &= 4 \\cdot (3x^2 - 5x + 2)^{4-1} \\cdot (6x - 5) \\\\
      &= 4(6x - 5)(3x^2 - 5x + 2)^3 \\\\
      &= \\mathbf{(24x - 20)(3x^2 - 5x + 2)^3}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Kesalahan paling umum siswa adalah lupa mengalikan dengan turunan fungsi dalamnya ($u'(x)$). Selalu periksa kembali apakah suku $u'(x)$ sudah dikalikan di akhir!"
  },
  {
    id: 15,
    category: "turunan-aljabar",
    categoryName: "Turunan Fungsi Aljabar",
    title: "Menentukan Turunan Pertama dari Perkalian Dua Fungsi (Product Rule)",
    kisi: "menentukan turunan pertama dari perkalian dua fungsi",
    materi: `
      <p>Jika suatu fungsi merupakan hasil kali dua fungsi yang berbeda variabelnya saling mengikat, $f(x) = u(x) \\cdot v(x)$, maka turunannya <strong>BUKAN</strong> hasil kali dari masing-masing turunannya!</p>
      <p><strong>Aturan Hasil Kali (Product Rule):</strong></p>
      $$f'(x) = u'(x) \\cdot v(x) + u(x) \\cdot v'(x)$$
      <p>Aturan ini diturunkan langsung dari definisi limit turunan: $\\lim_{h \\to 0} \\frac{u(x+h)v(x+h) - u(x)v(x)}{h}$.</p>
    `,
    rumus: "f(x) = u \\cdot v \\implies f'(x) = u' v + u v'",
    contohSoal: `Tentukan turunan pertama dari fungsi:
$$f(x) = (2x^2 - 3)(4x + 5)$$`,
    pembahasan: `
      <p><strong>Langkah 1: Tetapkan Pemisalan $u(x)$ dan $v(x)$</strong><br>
      Misalkan:
      $$u = 2x^2 - 3 \\implies u' = 4x$$
      $$v = 4x + 5 \\implies v' = 4$$</p>

      <p><strong>Langkah 2: Terapkan Rumus $f'(x) = u'v + uv'$</strong>
      $$\\begin{aligned}
      f'(x) &= (4x)(4x + 5) + (2x^2 - 3)(4) \\\\
      &= (16x^2 + 20x) + (8x^2 - 12) \\\\
      &= (16x^2 + 8x^2) + 20x - 12 \\\\
      &= \\mathbf{24x^2 + 20x - 12}
      \\end{aligned}$$</p>
      <p><em>(Verifikasi dengan penjabaran aljabar langsung: $f(x) = 8x^3 + 10x^2 - 12x - 15 \\implies f'(x) = 24x^2 + 20x - 12$. Hasilnya identik).</em></p>
    `,
    tipsPenting: "Tanda operasi pada turunan perkalian adalah PENJUMLAHAN ($u'v + uv'$), jangan tertukar dengan turunan pembagian yang menggunakan pengurangan."
  },
  {
    id: 16,
    category: "turunan-aljabar",
    categoryName: "Turunan Fungsi Aljabar",
    title: "Menentukan Turunan Pertama dari Pembagian Dua Fungsi (Quotient Rule)",
    kisi: "menentukan turunan pertama dari pembagian dua fungsi",
    materi: `
      <p>Untuk fungsi berbentuk pecahan rasional $f(x) = \\frac{u(x)}{v(x)}$ dengan penyebut $v(x) \\neq 0$, kita wajib menggunakan <strong>Aturan Hasil Bagi (Quotient Rule)</strong>.</p>
      <p><strong>Rumus Aturan Pembagian:</strong></p>
      $$f'(x) = \\frac{u'(x) \\cdot v(x) - u(x) \\cdot v'(x)}{[v(x)]^2}$$
      <p><strong>Catatan Kritis:</strong></p>
      <ul>
        <li>Urutan pembilang <strong>tidak boleh terbalik</strong> karena operasinya adalah pengurangan: suku pertama harus diawali dengan turunan pembilang ($u'v$), kemudian dikurangi ($uv'$).</li>
        <li>Penyebut dikuadratkan tanpa perlu diturunkan: $[v(x)]^2$. Pada umumnya penyebut tidak perlu dijabarkan kecuali diminta menyederhanakan.</li>
      </ul>
    `,
    rumus: "f(x) = \\frac{u}{v} \\implies f'(x) = \\frac{u' v - u v'}{v^2}",
    contohSoal: `Tentukan turunan pertama dari fungsi pecahan:
$$f(x) = \\frac{3x - 2}{2x + 1}$$
dan hitung nilai dari $f'(1)$!`,
    pembahasan: `
      <p><strong>Langkah 1: Identifikasi $u$ dan $v$ beserta Turunannya</strong>
      $$u = 3x - 2 \\implies u' = 3$$
      $$v = 2x + 1 \\implies v' = 2$$</p>

      <p><strong>Langkah 2: Terapkan Rumus $f'(x) = \\frac{u'v - uv'}{v^2}$</strong>
      $$\\begin{aligned}
      f'(x) &= \\frac{3(2x + 1) - (3x - 2)(2)}{(2x + 1)^2} \\\\
      &= \\frac{(6x + 3) - (6x - 4)}{(2x + 1)^2} \\\\
      &= \\frac{6x + 3 - 6x + 4}{(2x + 1)^2} \\\\
      &= \\mathbf{\\frac{7}{(2x + 1)^2}}
      \\end{aligned}$$</p>

      <p><strong>Langkah 3: Hitung $f'(1)$</strong>
      $$f'(1) = \\frac{7}{(2(1) + 1)^2} = \\frac{7}{(3)^2} = \\mathbf{\\frac{7}{9}}$$</p>
    `,
    tipsPenting: "Rumus cepat untuk fungsi linear $f(x) = \\frac{ax + b}{cx + d}$ adalah $f'(x) = \\frac{ad - bc}{(cx + d)^2}$. Untuk soal di atas: $\\frac{(3)(1) - (-2)(2)}{(2x+1)^2} = \\frac{3 - (-4)}{(2x+1)^2} = \\frac{7}{(2x+1)^2}$!"
  },
  {
    id: 17,
    category: "turunan-aljabar",
    categoryName: "Aplikasi & Konsep Turunan",
    title: "Menentukan Rumus Turunan, Nilai pada Titik, dan Pembuat Nol Turunan",
    kisi: "menentukan  rumus turunan pertama, nilai turunan pertama pada titik tertentu, dan pembuat nol fungsi turunan.",
    materi: `
      <p>Indikator ini menguji penguasaan komprehensif konsep turunan dalam 3 tahapan analitis:</p>
      <ol>
        <li><strong>Rumus Turunan $f'(x)$:</strong> Menurunkan fungsi aljabar secara umum.</li>
        <li><strong>Nilai Turunan pada Titik $x = c$:</strong> Mengevaluasi gradien garis singgung kurva di $x = c$, yaitu $m = f'(c)$.</li>
        <li><strong>Pembuat Nol Turunan (Titik Stasioner / Kritis):</strong> Mencari nilai-nilai $x$ yang memenuhi persamaan:
        $$f'(x) = 0$$
        Titik-titik ini adalah absis di mana garis singgung kurva berposisi horizontal (sejajar sumbu-X), yang merupakan kandidat titik balik maksimum, titik balik minimum, atau titik belok stasioner.</li>
      </ol>
    `,
    rumus: "f'(x) = 0 \\implies x \\text{ adalah pembuat nol turunan (titik stasioner)}",
    contohSoal: `Diberikan fungsi kubik:
$$f(x) = \\frac{1}{3}x^3 - x^2 - 8x + 12$$
Tentukan:
<ol type="a">
  <li>Rumus turunan pertama $f'(x)$</li>
  <li>Nilai turunan pada titik $x = 1$, yaitu $f'(1)$</li>
  <li>Nilai-nilai $x$ yang merupakan pembuat nol dari fungsi turunan $f'(x)$</li>
</ol>`,
    pembahasan: `
      <p><strong>Penyelesaian Bagian (a) - Rumus Turunan:</strong>
      $$f'(x) = \\frac{d}{dx}\\left(\\frac{1}{3}x^3 - x^2 - 8x + 12\\right) = \\mathbf{x^2 - 2x - 8}$$</p>

      <p><strong>Penyelesaian Bagian (b) - Nilai Turunan pada $x = 1$:</strong>
      $$f'(1) = (1)^2 - 2(1) - 8 = 1 - 2 - 8 = \\mathbf{-9}$$</p>

      <p><strong>Penyelesaian Bagian (c) - Pembuat Nol Fungsi Turunan ($f'(x) = 0$):</strong>
      $$x^2 - 2x - 8 = 0$$
      Faktorkan persamaan kuadrat di atas:
      $$(x - 4)(x + 2) = 0$$
      Maka nilai-nilai $x$ pembuat nol turunan adalah:
      $$\\mathbf{x = 4} \\quad \\text{atau} \\quad \\mathbf{x = -2}$$</p>
    `,
    tipsPenting: "Pembuat nol turunan pertama ($f'(x) = 0$) adalah konsep dasar untuk menentukan interval fungsi naik/turun dan titik stasioner (ekstrem) fungsi."
  },
  {
    id: 18,
    category: "turunan-trig-aplikasi",
    categoryName: "Turunan Fungsi Trigonometri",
    title: "Menentukan Turunan Pertama dari Operasi Fungsi Trigonometri",
    kisi: "menentukan turunan pertama dari operasi  fungsi trigonometri",
    materi: `
      <p>Turunan dasar untuk enam fungsi trigonometri standar adalah:</p>
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem; margin:0.8rem 0;">
        <div style="background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:6px;">$\\frac{d}{dx}(\\sin x) = \\cos x$</div>
        <div style="background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:6px;">$\\frac{d}{dx}(\\cos x) = -\\sin x$</div>
        <div style="background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:6px;">$\\frac{d}{dx}(\\tan x) = \\sec^2 x$</div>
        <div style="background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:6px;">$\\frac{d}{dx}(\\cot x) = -\\csc^2 x$</div>
      </div>
      <p><strong>Perluasan dengan Sudut Linear $(ax + b)$:</strong></p>
      <ul>
        <li>$\\frac{d}{dx}[\\sin(ax + b)] = a \\cdot \\cos(ax + b)$</li>
        <li>$\\frac{d}{dx}[\\cos(ax + b)] = -a \\cdot \\sin(ax + b)$</li>
        <li>$\\frac{d}{dx}[\\tan(ax + b)] = a \\cdot \\sec^2(ax + b)$</li>
      </ul>
      <p>Sifat kelinearan berlaku: turunan dari penjumlahan/pengurangan adalah penjumlahan/pengurangan dari masing-masing turunannya.</p>
    `,
    rumus: "\\frac{d}{dx}[A \\sin(ax + b) + B \\cos(cx + d)] = a A \\cos(ax + b) - c B \\sin(cx + d)",
    contohSoal: `Tentukan turunan pertama dari fungsi trigonometri:
$$f(x) = 4\\sin(3x - \\pi) - 2\\cos(5x)$$
dan hitung nilai $f'(0)$!`,
    pembahasan: `
      <p><strong>Langkah 1: Turunkan Tiap Suku Berdasarkan Aturan Sudut Linear</strong><br>
      Suku pertama:
      $$\\frac{d}{dx}[4\\sin(3x - \\pi)] = 4 \\cdot (3) \\cdot \\cos(3x - \\pi) = 12\\cos(3x - \\pi)$$
      Suku kedua:
      $$\\frac{d}{dx}[-2\\cos(5x)] = -2 \\cdot (-5\\sin(5x)) = +10\\sin(5x)$$</p>

      <p>Sehingga rumus turunan pertama adalah:
      $$f'(x) = \\mathbf{12\\cos(3x - \\pi) + 10\\sin(5x)}$$</p>

      <p><strong>Langkah 2: Evaluasi Nilai pada $x = 0$</strong>
      $$\\begin{aligned}
      f'(0) &= 12\\cos(3(0) - \\pi) + 10\\sin(5(0)) \\\\
      &= 12\\cos(-\\pi) + 10\\sin(0) \\\\
      &= 12(-1) + 10(0) = -12 + 0 = \\mathbf{-12}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Ingat fungsi yang diawali dengan huruf 'C' (Kosinus, Kotangen, Kosekan) hasil turunannya selalu bernilai NEGATIF!"
  },
  {
    id: 19,
    category: "turunan-trig-aplikasi",
    categoryName: "Turunan Fungsi Trigonometri",
    title: "Menentukan Turunan Pertama Fungsi Trigonometri Bentuk f(x) = [u(x)]^n",
    kisi: "menentukan turunan pertama fungsi trigonometri bentuk f(x)=[u(x)]^n",
    materi: `
      <p>Ketika fungsi trigonometri dipangkatkan, misalnya $f(x) = \\sin^n(v(x)) = [\\sin(v(x))]^n$, kita menerapkan <strong>Aturan Rantai Bertingkat (Tiga Lapis)</strong>:</p>
      <ol>
        <li><strong>Lapis 1 (Pangkat luar):</strong> Turunkan pangkatnya $\\implies n \\cdot [\\sin(v(x))]^{n-1}$</li>
        <li><strong>Lapis 2 (Fungsi trigonometri):</strong> Turunkan fungsi trigonometrinya $\\implies \\cos(v(x))$</li>
        <li><strong>Lapis 3 (Sudut dalam):</strong> Turunkan sudut dalamnya $\\implies v'(x)$</li>
      </ol>
      <p>Hasil kali ketiganya adalah:
      $$f'(x) = n \\cdot \\sin^{n-1}(v(x)) \\cdot \\cos(v(x)) \\cdot v'(x)$$</p>
    `,
    rumus: "f(x) = \\sin^n(ax + b) \\implies f'(x) = n \\cdot a \\cdot \\sin^{n-1}(ax + b) \\cdot \\cos(ax + b)",
    contohSoal: `Tentukan turunan pertama dari fungsi:
$$f(x) = \\cos^3(4x - 2)$$`,
    pembahasan: `
      <p><strong>Langkah 1: Identifikasi Lapisan Fungsi</strong>
      <ul>
        <li>Lapisan luar (pangkat): $[\\dots]^3$ dengan $n = 3$</li>
        <li>Lapisan tengah (trigonometri): $\\cos(\\dots)$</li>
        <li>Lapisan dalam (sudut): $v(x) = 4x - 2 \\implies v'(x) = 4$</li>
      </ul></p>

      <p><strong>Langkah 2: Terapkan Aturan Rantai Bertingkat</strong>
      $$\\begin{aligned}
      f'(x) &= 3[\\cos(4x - 2)]^{3-1} \\cdot \\frac{d}{dx}[\\cos(4x - 2)] \\\\
      &= 3\\cos^2(4x - 2) \\cdot \\left(-\\sin(4x - 2)\\right) \\cdot \\frac{d}{dx}(4x - 2) \\\\
      &= 3\\cos^2(4x - 2) \\cdot \\left(-\\sin(4x - 2)\\right) \\cdot (4) \\\\
      &= -12 \\cos^2(4x - 2) \\sin(4x - 2)
      \\end{aligned}$$</p>

      <p><strong>Langkah 3: Bentuk Sudut Rangkap Alternatif (Sering Muncul di Pilihan Ganda)</strong><br>
      Karena $2\\sin A \\cos A = \\sin 2A$:
      $$\\begin{aligned}
      f'(x) &= -6 \\cos(4x - 2) \\cdot [2\\sin(4x - 2)\\cos(4x - 2)] \\\\
      &= \\mathbf{-6 \\cos(4x - 2) \\sin(8x - 4)}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Di soal pilihan ganda ujian sekolah/UTBK, jawaban sering dimanipulasi menggunakan identitas sudut rangkap $2\\sin\\theta\\cos\\theta = \\sin 2\\theta$."
  },
  {
    id: 20,
    category: "turunan-trig-aplikasi",
    categoryName: "Aplikasi & Konsep Turunan",
    title: "Menentukan Tinggi Maksimum dengan Menggunakan Turunan (Optimasi Ekstrem)",
    kisi: "menentukan tinggi maksimum dengan menggunakan turunan",
    materi: `
      <p>Pada gerak vertikal ke atas (seperti peluru atau roket), fungsi ketinggian terhadap waktu dimodelkan oleh persamaan kuadrat $h(t) = v_0 t - \\frac{1}{2}g t^2$.</p>
      <p><strong>Prinsip Maksimum Turunan:</strong></p>
      <ul>
        <li>Pada puncak tertinggi (titik balik maksimum), kecepatan sesaat benda bernilai nol:
        $$h'(t) = v(t) = 0$$</li>
        <li>Selesaikan persamaan $h'(t) = 0$ untuk memperoleh waktu menuju puncak ($t_{maks}$).</li>
        <li>Substitusikan nilai $t_{maks}$ tersebut kembali ke fungsi ketinggian awal $h(t)$ untuk mendapatkan <strong>tinggi maksimum $h_{maks} = h(t_{maks})$</strong>.</li>
      </ul>
      <p><em>Uji Turunan Kedua:</em> Karena $h''(t) = -g < 0$, terbukti bahwa titik stasioner tersebut merupakan titik balik maksimum mutlak.</p>
    `,
    rumus: "h'(t) = 0 \\implies t_{maks}, \\quad h_{maks} = h(t_{maks})",
    contohSoal: `Sebuah peluru ditembakkan vertikal ke atas. Ketinggian peluru setelah $t$ detik memenuhi persamaan lintasan:
$$h(t) = 40t - 5t^2$$
(dalam satuan meter, $t$ dalam detik). Tentukan:
<ol type="a">
  <li>Waktu yang dibutuhkan peluru untuk mencapai titik tertinggi (tinggi maksimum).</li>
  <li>Ketinggian maksimum yang dicapai peluru tersebut.</li>
</ol>`,
    pembahasan: `
      <p><strong>Penyelesaian Bagian (a) - Mencari Waktu $t_{maks}$:</strong><br>
      Syarat ketinggian maksimum dicapai saat turunan pertama sama dengan nol ($h'(t) = 0$):
      $$h'(t) = \\frac{d}{dt}(40t - 5t^2) = 40 - 10t$$
      Setarakan dengan nol:
      $$40 - 10t = 0 \\implies 10t = 40 \\implies \\mathbf{t = 4\\text{ detik}}$$
      Jadi, waktu untuk mencapai tinggi maksimum adalah 4 detik.</p>

      <p><strong>Penyelesaian Bagian (b) - Mencari Tinggi Maksimum $h_{maks}$:</strong><br>
      Substitusikan $t = 4$ ke persamaan ketinggian $h(t)$:
      $$\\begin{aligned}
      h_{maks} = h(4) &= 40(4) - 5(4)^2 \\\\
      &= 160 - 5(16) \\\\
      &= 160 - 80 = \\mathbf{80\\text{ meter}}
      \\end{aligned}$$</p>
    `,
    tipsPenting: "Jangan berhenti pada nilai $t$! Pertanyaan soal seringkali meminta 'tinggi maksimum' (dalam meter), bukan 'waktu mencapai puncak' (dalam detik). Pastikan memasukkan $t$ kembali ke fungsi $h(t)$."
  }
];

// ===================================================================
// DATASET 20 SOAL LATIHAN KUIS INTERAKTIF SEJENIS (PILIHAN GANDA A-E)
// ===================================================================
const QUIZ_QUESTIONS = [
  {
    id: 1,
    kisiId: 1,
    category: "limit-aljabar",
    question: "Diberikan tabel pendekatan nilai fungsi $f(x) = \\frac{x^2 - 9}{x - 3}$ di sekitar $x = 3$:<br><br><table style='margin:auto; border-collapse:collapse; text-align:center;'><tr><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>$x$</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>2.9</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>2.99</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>2.999</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3); color:#d4af37;'>3</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>3.001</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>3.01</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>3.1</td></tr><tr><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>$f(x)$</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>5.9</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>5.99</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>5.999</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3); color:#d4af37;'>?</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>6.001</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>6.01</td><td style='padding:4px 8px; border:1px solid rgba(212,175,55,0.3);'>6.1</td></tr></table><br>Nilai taksiran limit dari $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$ adalah...",
    options: [
      "3",
      "5",
      "6",
      "9",
      "Tidak terdefinisi"
    ],
    answer: 2, // C: 6
    hint: "Perhatikan pola angka: dari kiri mendekati 5.999 dan dari kanan mendekati 6.001. Bilangan bulat apa yang tepat berada di antaranya?",
    explanation: "Dari kiri: saat $x \\to 3^-$, nilai $f(x)$ bergerak $5.9 \\to 5.99 \\to 5.999 \\approx 6$. Dari kanan: saat $x \\to 3^+$, nilai $f(x)$ bergerak $6.1 \\to 6.01 \\to 6.001 \\approx 6$. Karena limit kiri sama dengan limit kanan yaitu 6, maka nilai limitnya adalah 6."
  },
  {
    id: 2,
    kisiId: 2,
    category: "limit-aljabar",
    question: "Diketahui $\\lim_{x \\to a} f(x) = 3$ dan $\\lim_{x \\to a} g(x) = -2$. Berdasarkan sifat-sifat limit fungsi aljabar, nilai dari $\\lim_{x \\to a} [2f(x) - g(x)]^2$ adalah...",
    options: [
      "16",
      "36",
      "64",
      "100",
      "144"
    ],
    answer: 2, // C: 64
    hint: "Terapkan sifat kelinearan: evaluasi terlebih dahulu nilai di dalam kurung $[2(3) - (-2)]$, lalu kuadratkan hasilnya.",
    explanation: "$\\lim_{x \\to a} [2f(x) - g(x)]^2 = [2\\lim f(x) - \\lim g(x)]^2 = [2(3) - (-2)]^2 = [6 + 2]^2 = 8^2 = 64$."
  },
  {
    id: 3,
    kisiId: 3,
    category: "limit-aljabar",
    question: "Nilai dari $\\lim_{x \\to 2} \\frac{3x^2 - 2x + 5}{x + 3}$ adalah...",
    options: [
      "1",
      "13/5",
      "17/5",
      "21/5",
      "5"
    ],
    answer: 1, // B: 13/5
    hint: "Gunakan metode substitusi langsung dengan mengganti setiap variabel $x$ dengan angka 2.",
    explanation: "Substitusi langsung $x = 2$: Pembilang = $3(2)^2 - 2(2) + 5 = 3(4) - 4 + 5 = 12 - 4 + 5 = 13$. Penyebut = $2 + 3 = 5$. Karena penyebut tidak nol, nilai limit = 13/5."
  },
  {
    id: 4,
    kisiId: 4,
    category: "limit-aljabar",
    question: "Nilai dari $\\lim_{x \\to 4} \\frac{x^2 - x - 12}{x^2 - 16}$ adalah...",
    options: [
      "1/2",
      "5/8",
      "7/8",
      "1",
      "9/8"
    ],
    answer: 2, // C: 7/8
    hint: "Faktorkan pembilang menjadi $(x - 4)(x + 3)$ dan selisih kuadrat penyebut $(x - 4)(x + 4)$, lalu coret $(x - 4)$.",
    explanation: "Substitusi langsung menghasilkan 0/0. Faktorkan: $\\frac{x^2 - x - 12}{x^2 - 16} = \\frac{(x - 4)(x + 3)}{(x - 4)(x + 4)} = \\frac{x + 3}{x + 4}$. Substitusikan $x = 4$: $\\frac{4 + 3}{4 + 4} = \\frac{7}{8}$."
  },
  {
    id: 5,
    kisiId: 5,
    category: "limit-aljabar",
    question: "Nilai dari $\\lim_{x \\to 5} \\frac{\\sqrt{x + 4} - 3}{x - 5}$ adalah...",
    options: [
      "1/9",
      "1/6",
      "1/3",
      "2/3",
      "1"
    ],
    answer: 1, // B: 1/6
    hint: "Kalikan pembilang dan penyebut dengan bentuk sekawan $(\\sqrt{x + 4} + 3)$.",
    explanation: "Kalikan sekawan: $\\frac{\\sqrt{x+4}-3}{x-5} \\cdot \\frac{\\sqrt{x+4}+3}{\\sqrt{x+4}+3} = \\frac{(x+4) - 9}{(x-5)(\\sqrt{x+4}+3)} = \\frac{x-5}{(x-5)(\\sqrt{x+4}+3)} = \\frac{1}{\\sqrt{x+4}+3}$. Substitusi $x = 5$: $\\frac{1}{\\sqrt{9}+3} = \\frac{1}{3+3} = \\frac{1}{6}$."
  },
  {
    id: 6,
    kisiId: 6,
    category: "limit-takhingga",
    question: "Nilai dari $\\lim_{x \\to \\infty} \\left( 9 - \\frac{4}{x} + \\frac{15}{x^2 + 1} \\right)$ adalah...",
    options: [
      "0",
      "4",
      "9",
      "15",
      "Tak hingga ($\\infty$)"
    ],
    answer: 2, // C: 9
    hint: "Setiap pecahan yang penyebutnya memuat $x$ akan bernilai mendekati 0 ketika $x \\to \\infty$.",
    explanation: "Berdasarkan teorema limit tak hingga: $\\lim_{x \\to \\infty} \\frac{4}{x} = 0$ dan $\\lim_{x \\to \\infty} \\frac{15}{x^2+1} = 0$. Maka limit = $9 - 0 + 0 = 9$."
  },
  {
    id: 7,
    kisiId: 7,
    category: "limit-takhingga",
    question: "Nilai dari $\\lim_{x \\to \\infty} \\frac{6x^3 - 4x^2 + 7}{2x^3 + 5x - 3}$ adalah...",
    options: [
      "0",
      "2",
      "3",
      "6",
      "Tak hingga ($\\infty$)"
    ],
    answer: 2, // C: 3
    hint: "Derajat tertinggi pembilang dan penyebut sama-sama $x^3$. Bandingkan koefisiennya: 6 dibagi 2.",
    explanation: "Karena pangkat tertinggi pembilang sama dengan pangkat tertinggi penyebut ($n = m = 3$), nilai limit ditentukan oleh rasio koefisien pangkat tertinggi: $\\frac{6}{2} = 3$."
  },
  {
    id: 8,
    kisiId: 8,
    category: "limit-takhingga",
    question: "Nilai dari $\\lim_{x \\to \\infty} \\left( \\sqrt{9x^2 - 6x + 5} - (3x + 2) \\right)$ adalah...",
    options: [
      "-3",
      "-2",
      "-1",
      "1",
      "3"
    ],
    answer: 0, // A: -3
    hint: "Ubah $(3x + 2)$ menjadi $\\sqrt{(3x+2)^2} = \\sqrt{9x^2 + 12x + 4}$, lalu gunakan rumus cepat $\\frac{b - q}{2\\sqrt{a}}$.",
    explanation: "Ubah suku kedua: $(3x + 2) = \\sqrt{9x^2 + 12x + 4}$. Diperoleh $a = 9, b = -6, q = 12$. Terapkan rumus: $\\frac{b - q}{2\\sqrt{a}} = \\frac{-6 - 12}{2\\sqrt{9}} = \\frac{-18}{2(3)} = \\frac{-18}{6} = -3$."
  },
  {
    id: 9,
    kisiId: 9,
    category: "limit-trigonometri",
    question: "Nilai dari $\\lim_{x \\to 0} \\frac{x \\cdot \\sin 8x}{\\tan 2x \\cdot \\sin 4x}$ adalah...",
    options: [
      "1",
      "2",
      "4",
      "8",
      "16"
    ],
    answer: 0, // A: 1
    hint: "Pasangkan suku-suku: $\\left(\\frac{x}{\\tan 2x}\\right) \\cdot \\left(\\frac{\\sin 8x}{\\sin 4x}\\right)$.",
    explanation: "$\\lim_{x \\to 0} \\left(\\frac{x}{\\tan 2x}\\right) \\left(\\frac{\\sin 8x}{\\sin 4x}\\right) = \\left(\\frac{1}{2}\\right) \\cdot \\left(\\frac{8}{4}\\right) = \\frac{1}{2} \\cdot 2 = 1$."
  },
  {
    id: 10,
    kisiId: 10,
    category: "limit-trigonometri",
    question: "Nilai dari $\\lim_{x \\to 0} \\frac{1 - \\cos 6x}{2x \\cdot \\sin 3x}$ adalah...",
    options: [
      "1",
      "2",
      "3",
      "6",
      "9"
    ],
    answer: 2, // C: 3
    hint: "Ubah $1 - \\cos 6x = 2\\sin^2(3x) = 2\\sin(3x)\\sin(3x)$, lalu coret dengan penyebut.",
    explanation: "$\\lim_{x \\to 0} \\frac{2\\sin^2(3x)}{2x \\sin(3x)} = \\lim_{x \\to 0} \\frac{2\\sin(3x)\\sin(3x)}{2x \\sin(3x)} = \\lim_{x \\to 0} \\frac{\\sin(3x)}{x} = 3$."
  },
  {
    id: 11,
    kisiId: 11,
    category: "limit-trigonometri",
    question: "Nilai dari $\\lim_{x \\to \\infty} 5x \\cdot \\sin\\left(\\frac{2}{x}\\right)$ adalah...",
    options: [
      "0",
      "2/5",
      "5/2",
      "10",
      "Tak hingga ($\\infty$)"
    ],
    answer: 3, // D: 10
    hint: "Misalkan $y = \\frac{1}{x}$, sehingga saat $x \\to \\infty$, variabel $y \\to 0$.",
    explanation: "Misalkan $y = 1/x$. Maka $x = 1/y$. $\\lim_{x \\to \\infty} 5x \\sin(2/x) = \\lim_{y \\to 0} 5(1/y)\\sin(2y) = 5 \\cdot \\lim_{y \\to 0} \\frac{\\sin(2y)}{y} = 5 \\cdot 2 = 10$."
  },
  {
    id: 12,
    kisiId: 12,
    category: "turunan-aljabar",
    question: "Sebuah partikel bergerak dengan persamaan posisi $s(t) = t^3 - 6t^2 + 9t + 5$ (meter). Kecepatan benda pada saat $t = 4$ detik adalah...",
    options: [
      "3 m/s",
      "5 m/s",
      "9 m/s",
      "12 m/s",
      "15 m/s"
    ],
    answer: 2, // C: 9 m/s
    hint: "Cari turunan pertama posisi: $v(t) = s'(t) = 3t^2 - 12t + 9$, kemudian substitusikan $t = 4$.",
    explanation: "Fungsi kecepatan $v(t) = s'(t) = 3t^2 - 12t + 9$. Pada $t = 4$: $v(4) = 3(4)^2 - 12(4) + 9 = 3(16) - 48 + 9 = 48 - 48 + 9 = 9\\text{ m/s}$."
  },
  {
    id: 13,
    kisiId: 13,
    category: "turunan-aljabar",
    question: "Turunan pertama dari fungsi polinomial $f(x) = 2x^4 - 5x^3 + 4x^2 - 7x + 6$ adalah...",
    options: [
      "$8x^3 - 15x^2 + 8x - 7$",
      "$8x^3 - 15x^2 + 4x - 7$",
      "$6x^3 - 15x^2 + 8x - 7$",
      "$8x^4 - 15x^3 + 8x^2 - 7$",
      "$8x^3 - 10x^2 + 8x - 7$"
    ],
    answer: 0, // A
    hint: "Kalikan koefisien dengan pangkat, lalu kurangi pangkatnya sebesar 1.",
    explanation: "$f'(x) = 4 \\cdot 2x^{4-1} - 3 \\cdot 5x^{3-1} + 2 \\cdot 4x^{2-1} - 7(1) + 0 = 8x^3 - 15x^2 + 8x - 7$."
  },
  {
    id: 14,
    kisiId: 14,
    category: "turunan-aljabar",
    question: "Turunan pertama dari fungsi $f(x) = (2x^3 - 5x)^4$ adalah...",
    options: [
      "$4(2x^3 - 5x)^3$",
      "$(6x^2 - 5)(2x^3 - 5x)^3$",
      "$4(6x^2 - 5)(2x^3 - 5x)^3$",
      "$4(6x^2 - 5)(2x^3 - 5x)^4$",
      "$(24x^2 - 20)(2x^3 - 5x)^4$"
    ],
    answer: 2, // C
    hint: "Aturan rantai: $f'(x) = n [u(x)]^{n-1} \\cdot u'(x)$. Turunan fungsi dalam adalah $6x^2 - 5$.",
    explanation: "Dengan $u = 2x^3 - 5x \\implies u' = 6x^2 - 5$. Maka $f'(x) = 4(2x^3 - 5x)^{4-1} \\cdot (6x^2 - 5) = 4(6x^2 - 5)(2x^3 - 5x)^3$."
  },
  {
    id: 15,
    kisiId: 15,
    category: "turunan-aljabar",
    question: "Turunan pertama dari perkalian fungsi $f(x) = (3x - 2)(x^2 + 4x - 1)$ adalah...",
    options: [
      "$9x^2 + 20x - 11$",
      "$9x^2 + 10x - 11$",
      "$6x^2 + 20x - 11$",
      "$9x^2 + 20x + 11$",
      "$3x^2 + 8x - 11$"
    ],
    answer: 0, // A
    hint: "Gunakan rumus $(u \\cdot v)' = u'v + uv'$ dengan $u = 3x - 2$ dan $v = x^2 + 4x - 1$.",
    explanation: "$u' = 3$ dan $v' = 2x + 4$. Maka $f'(x) = 3(x^2 + 4x - 1) + (3x - 2)(2x + 4) = (3x^2 + 12x - 3) + (6x^2 + 12x - 4x - 8) = 3x^2 + 12x - 3 + 6x^2 + 8x - 8 = 9x^2 + 20x - 11$."
  },
  {
    id: 16,
    kisiId: 16,
    category: "turunan-aljabar",
    question: "Turunan pertama dari fungsi pembagian $f(x) = \\frac{2x + 5}{x - 3}$ adalah...",
    options: [
      "$\\frac{11}{(x - 3)^2}$",
      "$\\frac{-11}{(x - 3)^2}$",
      "$\\frac{1}{(x - 3)^2}$",
      "$\\frac{-1}{(x - 3)^2}$",
      "$\\frac{2}{(x - 3)^2}$"
    ],
    answer: 1, // B: -11/(x-3)^2
    hint: "Gunakan rumus $\\frac{u'v - uv'}{v^2}$ atau rumus cepat $\\frac{ad - bc}{(cx + d)^2}$.",
    explanation: "Dengan $u = 2x + 5 \\implies u' = 2$ dan $v = x - 3 \\implies v' = 1$. $f'(x) = \\frac{2(x - 3) - (2x + 5)(1)}{(x - 3)^2} = \\frac{2x - 6 - 2x - 5}{(x - 3)^2} = \\frac{-11}{(x - 3)^2}$."
  },
  {
    id: 17,
    kisiId: 17,
    category: "turunan-aljabar",
    question: "Diketahui fungsi $f(x) = 2x^3 - 3x^2 - 12x + 8$. Nilai-nilai $x$ yang menjadi pembuat nol dari fungsi turunan $f'(x) = 0$ adalah...",
    options: [
      "$x = -2$ atau $x = 1$",
      "$x = -1$ atau $x = 2$",
      "$x = -3$ atau $x = 4$",
      "$x = -4$ atau $x = 3$",
      "$x = 1$ atau $x = 6$"
    ],
    answer: 1, // B: x = -1 atau x = 2
    hint: "Turunkan fungsi menjadi $f'(x) = 6x^2 - 6x - 12 = 0$, bagi dengan 6, lalu faktorkan.",
    explanation: "$f'(x) = 6x^2 - 6x - 12 = 0 \\implies 6(x^2 - x - 2) = 0 \\implies (x - 2)(x + 1) = 0$. Jadi pembuat nol turunan adalah $x = 2$ atau $x = -1$."
  },
  {
    id: 18,
    kisiId: 18,
    category: "turunan-trig-aplikasi",
    question: "Turunan pertama dari fungsi trigonometri $f(x) = 3\\sin(4x) - 2\\cos(3x)$ adalah...",
    options: [
      "$12\\cos(4x) - 6\\sin(3x)$",
      "$12\\cos(4x) + 6\\sin(3x)$",
      "$-12\\cos(4x) + 6\\sin(3x)$",
      "$3\\cos(4x) + 2\\sin(3x)$",
      "$12\\cos(4x) - 2\\sin(3x)$"
    ],
    answer: 1, // B: 12 cos(4x) + 6 sin(3x)
    hint: "Perhatikan tanda minus pada turunan kosinus: $\\frac{d}{dx}[-2\\cos(3x)] = -2(-3\\sin 3x) = +6\\sin 3x$.",
    explanation: "$f'(x) = 3 \\cdot 4\\cos(4x) - 2(-3\\sin(3x)) = 12\\cos(4x) + 6\\sin(3x)$."
  },
  {
    id: 19,
    kisiId: 19,
    category: "turunan-trig-aplikasi",
    question: "Turunan pertama dari fungsi $f(x) = \\sin^4(3x)$ adalah...",
    options: [
      "$4\\sin^3(3x)$",
      "$12\\sin^3(3x)$",
      "$12\\sin^3(3x)\\cos(3x)$",
      "$4\\sin^3(3x)\\cos(3x)$",
      "$-12\\sin^3(3x)\\cos(3x)$"
    ],
    answer: 2, // C
    hint: "Aturan rantai 3 lapis: turunkan pangkat (4), turunkan sinus (kosinus), dan turunkan sudutnya (3).",
    explanation: "$f'(x) = 4\\sin^{4-1}(3x) \\cdot \\cos(3x) \\cdot 3 = 12\\sin^3(3x)\\cos(3x)$."
  },
  {
    id: 20,
    kisiId: 20,
    category: "turunan-trig-aplikasi",
    question: "Sebuah roket air diluncurkan ke atas dengan ketinggian memenuhi persamaan $h(t) = 60t - 3t^2$ meter setelah $t$ detik. Tinggi maksimum yang dicapai roket tersebut adalah...",
    options: [
      "100 meter",
      "200 meter",
      "300 meter",
      "400 meter",
      "600 meter"
    ],
    answer: 2, // C: 300 meter
    hint: "Cari waktu maksimum dengan $h'(t) = 0 \\implies 60 - 6t = 0 \\implies t = 10$ s. Lalu hitung $h(10)$.",
    explanation: "Syarat maksimum $h'(t) = 0 \\implies 60 - 6t = 0 \\implies 6t = 60 \\implies t = 10$ detik. Tinggi maksimum $h(10) = 60(10) - 3(10)^2 = 600 - 3(100) = 600 - 300 = 300$ meter."
  }
];
