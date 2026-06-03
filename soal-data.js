window.problemSets = [
  {
    id: "trig-i",
    title: "Latihan Trigonometri I",
    source: "Latihan Trigonometri I.pdf",
    accent: "trig",
    problems: [
      {
        id: "TI-1",
        question: "(tan²30° · sin²60° + tan²60° · cos²30°) / (sin30° · cos60°)",
        answer: "10",
        steps: [
          "Ubah nilai sudut istimewa: tan30° = √3/3, sin60° = √3/2, tan60° = √3, cos30° = √3/2.",
          "Pembilang menjadi (1/3)(3/4) + (3)(3/4) = 1/4 + 9/4 = 5/2.",
          "Penyebut sin30° · cos60° = (1/2)(1/2) = 1/4.",
          "Hasil akhir = (5/2) / (1/4) = 10."
        ]
      },
      {
        id: "TI-2",
        question: "(sin²60° · sin²45° + cos²60° · cos²45°) / (tan30° · tan60°)",
        answer: "1/2",
        steps: [
          "sin²60° · sin²45° = (3/4)(1/2) = 3/8.",
          "cos²60° · cos²45° = (1/4)(1/2) = 1/8.",
          "Pembilang = 3/8 + 1/8 = 1/2, sedangkan tan30° · tan60° = 1.",
          "Hasil akhir = 1/2."
        ]
      },
      {
        id: "TI-3",
        question: "sin240° + sin225° + cos315°",
        answer: "-√3/2",
        steps: [
          "sin240° berada di kuadran III, jadi sin240° = -√3/2.",
          "sin225° = -√2/2 dan cos315° = √2/2.",
          "Dua suku √2 saling habis: -√2/2 + √2/2 = 0.",
          "Hasil akhir = -√3/2."
        ]
      },
      {
        id: "TI-4",
        question: "cos150° + sin45° + 1/2 cot(-330°)",
        answer: "√2/2",
        steps: [
          "cos150° = -√3/2 dan sin45° = √2/2.",
          "-330° sekoterminal dengan 30°, maka cot(-330°) = cot30° = √3.",
          "Suku √3 menjadi -√3/2 + √3/2 = 0.",
          "Hasil akhir = √2/2."
        ]
      },
      {
        id: "TI-5",
        question: "tan(-45°) + sin120° + cos225° - cos30°",
        answer: "-1 - √2/2",
        steps: [
          "tan(-45°) = -1, sin120° = √3/2, cos225° = -√2/2, cos30° = √3/2.",
          "Suku √3 habis karena √3/2 - √3/2 = 0.",
          "Sisa hasilnya -1 - √2/2."
        ]
      },
      {
        id: "TI-6",
        question: "(sin150° + sin30° + cos330°) / (tan45° + cos210°)",
        answer: "7 + 4√3",
        steps: [
          "Pembilang = 1/2 + 1/2 + √3/2 = (2 + √3)/2.",
          "Penyebut = 1 + (-√3/2) = (2 - √3)/2.",
          "Bagi pecahan menjadi (2 + √3)/(2 - √3).",
          "Rasionalkan penyebut, hasilnya 7 + 4√3."
        ]
      },
      {
        id: "TI-7",
        question: "(sin150° + sin120°) / (cos210° - cos300°)",
        answer: "-1",
        steps: [
          "Pembilang = 1/2 + √3/2 = (1 + √3)/2.",
          "Penyebut = -√3/2 - 1/2 = -(1 + √3)/2.",
          "Karena pembilang dan penyebut hanya beda tanda, hasilnya -1."
        ]
      },
      {
        id: "TI-8",
        question: "(sin270° · cos135° · tan135°) / (sin150° · cos225°)",
        answer: "2",
        steps: [
          "Pembilang = (-1)(-√2/2)(-1) = -√2/2.",
          "Penyebut = (1/2)(-√2/2) = -√2/4.",
          "Hasil = (-√2/2) / (-√2/4) = 2."
        ]
      },
      {
        id: "TI-9",
        question: "(cos105° · tan225°) / (sin15° · sin285°)",
        answer: "√6 - √2",
        steps: [
          "tan225° = 1, cos105° = -sin15°, dan sin285° = -sin75°.",
          "Bentuk menjadi 1/sin75°.",
          "sin75° = (√6 + √2)/4.",
          "Kebalikannya adalah √6 - √2."
        ]
      },
      {
        id: "TI-10",
        question: "sinA = 4/5 dan sinB = 5/13, A dan B lancip. Tentukan sin(A + B).",
        answer: "63/65",
        steps: [
          "Karena sudut lancip, cosA = 3/5 dan cosB = 12/13.",
          "Pakai sin(A + B) = sinA cosB + cosA sinB.",
          "Substitusi: (4/5)(12/13) + (3/5)(5/13) = 48/65 + 15/65.",
          "Hasil akhir = 63/65."
        ]
      },
      {
        id: "TI-11",
        question: "sinA = 5/13 dan cosB = 3/5, A dan B lancip. Tentukan sin(A + B) dan sin(A - B).",
        answer: "sin(A + B) = 63/65, sin(A - B) = -33/65",
        steps: [
          "cosA = 12/13 dan sinB = 4/5.",
          "sin(A + B) = (5/13)(3/5) + (12/13)(4/5) = 63/65.",
          "sin(A - B) = (5/13)(3/5) - (12/13)(4/5) = -33/65."
        ]
      },
      {
        id: "TI-12",
        question: "tanP = 3/4 dan tanQ = 7/24, P dan Q lancip. Tentukan sin(P + Q) dan sin(P - Q).",
        answer: "sin(P + Q) = 4/5, sin(P - Q) = 44/125",
        steps: [
          "Dari tanP = 3/4, ambil sinP = 3/5 dan cosP = 4/5.",
          "Dari tanQ = 7/24, ambil sinQ = 7/25 dan cosQ = 24/25.",
          "sin(P + Q) = 72/125 + 28/125 = 4/5.",
          "sin(P - Q) = 72/125 - 28/125 = 44/125."
        ]
      },
      {
        id: "TI-13",
        question: "cosA = 4/5 dan cosB = 3/5, A dan B lancip. Tentukan cos(A - B).",
        answer: "24/25",
        steps: [
          "sinA = 3/5 dan sinB = 4/5.",
          "cos(A - B) = cosA cosB + sinA sinB.",
          "Hasil = (4/5)(3/5) + (3/5)(4/5) = 24/25."
        ]
      },
      {
        id: "TI-14",
        question: "cosα = 3/5 dan cosβ = 12/13, α dan β lancip. Tentukan cos(α + β) dan cos(α - β).",
        answer: "cos(α + β) = 16/65, cos(α - β) = 56/65",
        steps: [
          "sinα = 4/5 dan sinβ = 5/13.",
          "cos(α + β) = cosα cosβ - sinα sinβ = 36/65 - 20/65 = 16/65.",
          "cos(α - β) = cosα cosβ + sinα sinβ = 36/65 + 20/65 = 56/65."
        ]
      },
      {
        id: "TI-15",
        question: "tanx = -3/4, x tumpul; tany = 15/8, y lancip. Tentukan cos(x + y) dan cos(x - y).",
        answer: "cos(x + y) = -77/85, cos(x - y) = 13/85",
        steps: [
          "Karena x tumpul, sinx = 3/5 dan cosx = -4/5.",
          "Karena y lancip, siny = 15/17 dan cosy = 8/17.",
          "cos(x + y) = cosx cosy - sinx siny = -77/85.",
          "cos(x - y) = cosx cosy + sinx siny = 13/85."
        ]
      },
      {
        id: "TI-16",
        question: "2 cos(x + π/4) = cos(x - π/4). Tentukan tanx.",
        answer: "1/3",
        steps: [
          "Uraikan: cos(x + π/4) = (√2/2)(cosx - sinx).",
          "Uraikan: cos(x - π/4) = (√2/2)(cosx + sinx).",
          "Setelah disederhanakan: 2(cosx - sinx) = cosx + sinx.",
          "Maka cosx = 3sinx, jadi tanx = 1/3."
        ]
      },
      {
        id: "TI-17",
        question: "cosA = 5/13 dan sinB = 4/5, A dan B lancip. Tentukan tan(A - B) dan tan(A + B).",
        answer: "tan(A - B) = 16/63, tan(A + B) = -56/33",
        steps: [
          "tanA = 12/5 dan tanB = 4/3.",
          "tan(A - B) = (tanA - tanB)/(1 + tanA tanB) = 16/63.",
          "tan(A + B) = (tanA + tanB)/(1 - tanA tanB) = -56/33."
        ]
      }
    ]
  },
  {
    id: "vektor-iv",
    title: "Latihan Vektor IV",
    source: "Latihan vektor IV.pdf",
    accent: "vektor",
    problems: [
      {
        id: "V4-1",
        question: "Proyeksi skalar p = (1, 2, -2) pada q = (3, -2, 6).",
        answer: "-13/7",
        steps: [
          "Rumus proyeksi skalar p pada q adalah (p · q)/|q|.",
          "p · q = 1·3 + 2·(-2) + (-2)·6 = -13.",
          "|q| = √(3² + (-2)² + 6²) = √49 = 7.",
          "Proyeksi skalar = -13/7. Jika yang diminta panjang proyeksi, nilainya 13/7."
        ]
      },
      {
        id: "V4-2",
        question: "Proyeksi vektor a = (1, 2, 3) pada b = (12, -4, 3).",
        answer: "(12/13, -4/13, 3/13)",
        steps: [
          "Rumus proyeksi vektor a pada b adalah ((a · b)/|b|²)b.",
          "a · b = 12 - 8 + 9 = 13 dan |b|² = 12² + (-4)² + 3² = 169.",
          "Faktor pengali = 13/169 = 1/13.",
          "Proyeksi vektor = (1/13)(12, -4, 3) = (12/13, -4/13, 3/13)."
        ]
      },
      {
        id: "V4-3",
        question: "a = (1, 1, 2), b = (4, -12, 6). Tentukan proyeksi skalar dan vektor dua arah.",
        answer: "Skalar a pada b = 2/7; skalar b pada a = 2√6/3; vektor a pada b = (4/49, -12/49, 6/49); vektor b pada a = (2/3, 2/3, 4/3).",
        steps: [
          "Hitung dot product: a · b = 4 - 12 + 12 = 4.",
          "|b| = 14 dan |a| = √6.",
          "Proyeksi skalar a pada b = 4/14 = 2/7; proyeksi skalar b pada a = 4/√6 = 2√6/3.",
          "Proyeksi vektor a pada b = (4/196)b = (4/49, -12/49, 6/49). Proyeksi vektor b pada a = (4/6)a = (2/3, 2/3, 4/3)."
        ]
      },
      {
        id: "V4-4",
        question: "Proyeksi vektor 3a - 2b pada c, dengan a = (-2, 1, 1), b = (1, 5, 0), c = (4, 4, -2).",
        answer: "(-22/3, -22/3, 11/3)",
        steps: [
          "Hitung dulu 3a - 2b = (-8, -7, 3).",
          "(3a - 2b) · c = (-8)4 + (-7)4 + 3(-2) = -66.",
          "|c|² = 4² + 4² + (-2)² = 36.",
          "Proyeksi = (-66/36)c = (-11/6)(4, 4, -2) = (-22/3, -22/3, 11/3)."
        ]
      },
      {
        id: "V4-5",
        question: "a = (-3, 4, x), b = (2, 3, -6). Panjang proyeksi a pada b adalah 6. Tentukan x.",
        answer: "x = -6 atau x = 8",
        steps: [
          "|b| = √(2² + 3² + (-6)²) = 7.",
          "a · b = -6 + 12 - 6x = 6 - 6x.",
          "Panjang proyeksi = |a · b|/|b|, maka |6 - 6x|/7 = 6.",
          "|1 - x| = 7, sehingga x = -6 atau x = 8."
        ]
      },
      {
        id: "V4-6",
        question: "a = (6, -1, 5), b = (3, -1, m), dan |proyeksi a pada b| = (2/5)|b|. Tentukan m.",
        answer: "m = 15 atau m = -5/2",
        steps: [
          "a · b = 19 + 5m dan |b|² = 10 + m².",
          "|proyeksi| = |a · b|/|b| = (2/5)|b|.",
          "Kalikan dengan |b|: |19 + 5m| = (2/5)(10 + m²).",
          "Kasus yang menghasilkan bilangan real memberi 2m² - 25m - 75 = 0, sehingga m = 15 atau m = -5/2."
        ]
      },
      {
        id: "V4-7",
        question: "Pendaki bergerak 10 m pada lereng bersudut 30° terhadap horizontal. Cek benar salah pernyataannya.",
        answer: "Proyeksi horizontal 5√3 m benar; proyeksi pada lereng 20 m salah; jarak horizontal 25√3 m benar jika 10 m dianggap tiap detik selama 5 detik.",
        steps: [
          "Komponen horizontal dari vektor miring adalah 10 cos30° = 10(√3/2) = 5√3 m.",
          "Proyeksi vektor pada arah lerengnya sendiri tetap 10 m, bukan 20 m.",
          "Jika gerak 10 m terjadi tiap detik, dalam 5 detik komponen horizontal menjadi 5 · 5√3 = 25√3 m."
        ]
      }
    ]
  },
  {
    id: "trig-iii",
    title: "Latihan Trigonometri III",
    source: "Latihan Trigonometri III+ (2).pdf",
    accent: "trig",
    problems: [
      {
        id: "T3-1",
        question: "Hitung nilai sin(-225°), cos690°, tan870°, cot(-225°), sec1140°, csc(-1500°).",
        answer: "√2/2; √3/2; -√3/3; -1; 2; -2√3/3",
        steps: [
          "Ubah tiap sudut ke sudut sekoterminal 0° sampai 360°.",
          "-225° menjadi 135°, 690° menjadi 330°, 870° menjadi 150°, -225° menjadi 135°.",
          "1140° menjadi 60°, sedangkan -1500° menjadi 300°.",
          "Hasil berurutan: √2/2, √3/2, -√3/3, -1, 2, -2√3/3."
        ]
      },
      {
        id: "T3-2",
        question: "Penyelesaian persamaan trigonometri untuk 0° ≤ x ≤ 360°.",
        answer: "a 60°,120°; b 135°,225°; c 30°,210°; d 0°,30°,180°,330°,360°; e 60°,180°,300°; f 140°,320°; g 19°,55°,91°,127°,163°,199°,235°,271°,307°,343°; h 90°,270°; i 30°,90°,150°,270°.",
        steps: [
          "Gunakan kuadran tanda: sin positif di I dan II, cos negatif di II dan III, tan positif di I dan III.",
          "Untuk bentuk hasil kali, buat tiap faktor sama dengan nol.",
          "Untuk tan(2x + 10°) = cot(3x - 15°), ubah cot u menjadi tan(90° - u), lalu samakan sudut dengan tambahan 180°k.",
          "Kumpulkan semua nilai x yang masih berada dalam interval 0° sampai 360°."
        ]
      },
      {
        id: "T3-3",
        question: "Jika x₁ dan x₂ solusi 2cos²x + 3cosx - 2 = 0, tentukan x₁² - x₂².",
        answer: "-86400 jika x₁ = 60° dan x₂ = 300°",
        steps: [
          "Misalkan u = cosx, maka 2u² + 3u - 2 = 0.",
          "Faktor: (2u - 1)(u + 2) = 0. Nilai u = -2 ditolak karena cos tidak mungkin kurang dari -1.",
          "Jadi cosx = 1/2, solusinya x = 60° dan x = 300°.",
          "Jika urutan x₁ = 60° dan x₂ = 300°, maka x₁² - x₂² = 3600 - 90000 = -86400."
        ]
      },
      {
        id: "T3-4",
        question: "Selesaikan sinx + cosx = √2; √3cosx + sinx = 1; cosx - √3sinx = 1; √3sinx + √2cosx = 2.",
        answer: "a 45°; b 90°,330°; c 0°,240°,360°; d sekitar 24,2° dan 77,3°.",
        steps: [
          "Gabungkan bentuk A sinx + B cosx menjadi R sin(x + α) atau R cos(x + α).",
          "Soal a maksimum √2 terjadi saat x = 45°.",
          "Soal b dan c bisa diubah ke bentuk 2 sin(x + α) atau 2 cos(x + α).",
          "Soal d punya R = √5, lalu selesaikan √5 sin(x + α) = 2 dengan α sekitar 39,2°."
        ]
      }
    ]
  },
  {
    id: "fungsi-i",
    title: "Latihan Fungsi I",
    source: "Latihan Fungsi I.pdf",
    accent: "fungsi",
    problems: [
      {
        id: "F1-1",
        question: "f(x) = 2sinx. Cek periode, maksimum, dan amplitudo.",
        answer: "Periode 2π benar; maksimum 2 benar; amplitudo 2 benar.",
        steps: [
          "Bentuk dasar sinx punya periode 2π.",
          "Koefisien 2 membuat nilai bergerak dari -2 sampai 2.",
          "Jadi maksimum = 2 dan amplitudo = 2."
        ]
      },
      {
        id: "F1-2",
        question: "Daerah hasil f(x) = 3cosx + 2.",
        answer: "-1 ≤ y ≤ 5",
        steps: [
          "cosx selalu berada di interval -1 sampai 1.",
          "Kalikan 3: -3 sampai 3.",
          "Tambah 2: -1 sampai 5."
        ]
      },
      {
        id: "F1-3",
        question: "Grafik sinus pada gambar: pilih persamaan yang sesuai.",
        answer: "f(x) = sin 3(x - π/12)",
        steps: [
          "Dari grafik, amplitudo 1 karena puncak dan lembahnya sekitar 1 dan -1.",
          "Jarak pola menunjukkan periode lebih pendek, yaitu koefisien sudut 3.",
          "Grafik bergeser ke kanan π/12.",
          "Maka bentuk yang cocok adalah sin 3(x - π/12)."
        ]
      },
      {
        id: "F1-4",
        question: "h(t) = 2sin(πt/6). Cek amplitudo, h(9), dan periode.",
        answer: "Amplitudo 2 benar; h(9) = -2 sehingga pernyataan 2 meter di atas salah; periode 12 menit benar.",
        steps: [
          "Amplitudo langsung dari koefisien 2.",
          "h(9) = 2sin(9π/6) = 2sin(3π/2) = -2.",
          "Periode untuk sin(πt/6) adalah 2π dibagi π/6 = 12."
        ]
      },
      {
        id: "F1-5",
        question: "Grafik trig pada gambar: amplitudo, minimum, dan daerah hasil.",
        answer: "Amplitudo 2 benar; minimum 2 salah; daerah hasil -2 ≤ y ≤ 2 benar.",
        steps: [
          "Dari grafik, puncak sekitar 2 dan lembah sekitar -2.",
          "Amplitudo = (2 - (-2))/2 = 2.",
          "Minimum grafik adalah -2, bukan 2.",
          "Daerah hasilnya -2 ≤ y ≤ 2."
        ]
      },
      {
        id: "F1-6",
        question: "Daerah hasil f(x) = -3cos4x + 1.",
        answer: "-2 ≤ y ≤ 4",
        steps: [
          "cos4x tetap berada di -1 sampai 1.",
          "-3cos4x berada di -3 sampai 3, hanya arah naik-turunnya terbalik.",
          "Tambah 1 menjadi -2 sampai 4."
        ]
      },
      {
        id: "F1-7",
        question: "y = 3sin(3x + 30°), 0° ≤ x ≤ 360°. Cek pernyataan maksimum, minimum, dan titik potong.",
        answer: "Maksimum 3 benar; maksimum hanya 130° salah; minimum -3 benar; minimum hanya 200° salah; titik (50°,0) benar.",
        steps: [
          "Nilai sin selalu -1 sampai 1, maka nilai y -3 sampai 3.",
          "Maksimum saat 3x + 30° = 90° + 360°k, jadi x = 20°, 140°, 260°.",
          "Minimum saat 3x + 30° = 270° + 360°k, jadi x = 80°, 200°, 320°.",
          "Untuk x = 50°, sudutnya 180°, sehingga y = 0."
        ]
      },
      {
        id: "F1-8",
        question: "y = 5 + 2cos(3x + π/6). Cek transformasi dan nilai maksimum.",
        answer: "Geser naik 5 benar; geser kiri π/6 salah; maksimum 7 benar.",
        steps: [
          "Tambahan +5 berarti grafik naik 5 satuan.",
          "3x + π/6 = 3(x + π/18), jadi geser kiri yang benar adalah π/18.",
          "Nilai maksimum = 5 + 2 = 7."
        ]
      },
      {
        id: "F1-9",
        question: "Grafik y = 1 + tanx. Cek periode, translasi, titik potong, dan asimtot.",
        answer: "Periode π benar; periode 2π salah; naik 1 benar; titik potong x bukan π/2; titik potong y adalah (0,1).",
        steps: [
          "Grafik tan punya periode π.",
          "+1 menggeser grafik ke atas satu satuan.",
          "Asimtot tetap di x = π/2 + kπ.",
          "Titik potong sumbu y terjadi saat x = 0, yaitu y = 1."
        ]
      },
      {
        id: "F1-10",
        question: "Domain f(x) = (x + 5)/(x² - x - 6).",
        answer: "x ≠ -2 dan x ≠ 3",
        steps: [
          "Domain fungsi rasional melarang penyebut sama dengan nol.",
          "x² - x - 6 = (x - 3)(x + 2).",
          "Maka x tidak boleh 3 dan -2."
        ]
      },
      {
        id: "F1-11",
        question: "f(x) = (x² - 4)/(x + 3). Cek asimtot vertikal, horizontal, dan miring.",
        answer: "Asimtot vertikal x = -3 benar; tidak punya asimtot horizontal; asimtot miring y = x - 3 benar.",
        steps: [
          "Penyebut nol saat x = -3, jadi ada asimtot vertikal x = -3.",
          "Derajat pembilang satu lebih tinggi dari penyebut, jadi bukan asimtot horizontal.",
          "Bagi x² - 4 dengan x + 3, hasilnya x - 3 sisa 5.",
          "Asimtot miringnya y = x - 3."
        ]
      },
      {
        id: "F1-12",
        question: "f(x) = x/(x + 1). Cek asimtot.",
        answer: "Asimtot vertikal x = -1 benar; asimtot horizontal y = 1 benar.",
        steps: [
          "Penyebut nol saat x = -1.",
          "Derajat pembilang dan penyebut sama.",
          "Asimtot horizontal adalah perbandingan koefisien tertinggi, yaitu 1/1 = 1."
        ]
      },
      {
        id: "F1-13",
        question: "f(x) = 3/(x² - 3x + 2). Cek domain dan range.",
        answer: "Domain x ≠ 1,2 benar; range y ≤ -12 atau y > 0 benar.",
        steps: [
          "Penyebut = (x - 1)(x - 2), jadi x ≠ 1 dan x ≠ 2.",
          "Penyebut berbentuk parabola dengan nilai minimum -1/4 di x = 3/2.",
          "Karena y = 3/penyebut, nilai y bisa positif atau paling besar negatifnya sampai -12.",
          "Range: y ≤ -12 atau y > 0."
        ]
      },
      {
        id: "F1-14",
        question: "f(x) = 2√(x - 1). Cek domain, range, dan x = 0.",
        answer: "Domain x ≥ 1 benar; range y ≥ 0; x = 0 tidak terdefinisi benar.",
        steps: [
          "Isi akar harus tidak negatif: x - 1 ≥ 0.",
          "Maka x ≥ 1.",
          "Akar selalu tidak negatif, dikali 2 tetap y ≥ 0.",
          "x = 0 membuat isi akar -1, jadi tidak terdefinisi."
        ]
      },
      {
        id: "F1-15",
        question: "f(x) = √(3x - 2). Cek nilai gabungan f(1), f(2), f(6), f(9).",
        answer: "f(1)+f(2)=3 benar; f(6)-f(1)=3 benar; f(6)-f(9)=-1 benar.",
        steps: [
          "Hitung: f(1)=1, f(2)=2, f(6)=4, f(9)=5.",
          "f(1)+f(2)=3.",
          "f(6)-f(1)=3.",
          "f(6)-f(9)=-1."
        ]
      },
      {
        id: "F1-16",
        question: "f(x) = √(1/(x² + 7x + 10)). Agar terdefinisi, tentukan x.",
        answer: "x < -5 atau x > -2",
        steps: [
          "Isi akar harus tidak negatif, dan karena bentuknya 1/penyebut, penyebut tidak boleh nol.",
          "Agar 1/(x² + 7x + 10) positif, penyebut harus positif.",
          "Faktorkan: x² + 7x + 10 = (x + 5)(x + 2).",
          "(x + 5)(x + 2) > 0 menghasilkan x < -5 atau x > -2."
        ]
      }
    ]
  },
  {
    id: "fungsi-ii",
    title: "Latihan Fungsi II",
    source: "Latihan fungsi II .pdf",
    accent: "fungsi",
    problems: [
      {
        id: "F2-1",
        question: "Grafik eksponen meningkat melalui titik kunci; cek bentuk fungsi dan monoton.",
        answer: "Bentuk f(x) = 3ˣ⁺¹ benar; grafik monoton naik benar.",
        steps: [
          "Grafik eksponen naik berarti basisnya lebih dari 1.",
          "Titik potong y sekitar 3 cocok dengan f(0) = 3.",
          "Bentuk yang sesuai adalah f(x) = 3ˣ⁺¹."
        ]
      },
      {
        id: "F2-2",
        question: "f(x) = -2²ˣ⁻¹. Cek sifat grafik dan f(1).",
        answer: "Monoton turun benar; monoton naik salah; f(1) = -2 benar.",
        steps: [
          "2²ˣ⁻¹ adalah eksponen naik.",
          "Tanda negatif di depan mencerminkan grafik ke bawah, sehingga menjadi turun.",
          "f(1) = -2²·¹⁻¹ = -2."
        ]
      },
      {
        id: "F2-3",
        question: "f(x) = 3ˣ⁺². Jika f(k) = 1, tentukan k.",
        answer: "k = -2",
        steps: [
          "1 dapat ditulis sebagai 3⁰.",
          "Maka 3ᵏ⁺² = 3⁰.",
          "Samakan pangkat: k + 2 = 0.",
          "Jadi k = -2."
        ]
      },
      {
        id: "F2-4",
        question: "Grafik f(x) = -aˣ. Cek nilai a dan tandanya.",
        answer: "a = 2 benar; a > 0 benar; a < 0 salah.",
        steps: [
          "Grafik melalui pola (0,-1), (1,-2), dan (2,-4).",
          "Pola tersebut cocok dengan -2ˣ.",
          "Jadi a = 2, dan basis eksponen harus positif."
        ]
      },
      {
        id: "F2-5",
        question: "f(x) = 2ˣ⁻⁴. Cek nilai f(2), f(3), dan f(4).",
        answer: "f(2)=1/4 benar; f(3)=1/2 benar; f(4)=1 benar.",
        steps: [
          "f(2)=2⁻²=1/4.",
          "f(3)=2⁻¹=1/2.",
          "f(4)=2⁰=1.",
          "Pernyataan yang tidak cocok dengan tiga nilai ini salah."
        ]
      },
      {
        id: "F2-6",
        question: "f(x) = -(1/3)·3ˣ⁻¹ + 1. Cek domain dan range.",
        answer: "Domain semua real benar; range y < 1 benar.",
        steps: [
          "Fungsi eksponen terdefinisi untuk semua x real.",
          "3ˣ⁻¹ selalu positif.",
          "Dikali negatif lalu ditambah 1 membuat nilai selalu kurang dari 1.",
          "Jadi range y < 1."
        ]
      },
      {
        id: "F2-7",
        question: "N(t) = N₀ · 2⁻ᵗ/⁸. Setelah 16 hari tersisa 16. Tentukan N₀.",
        answer: "64",
        steps: [
          "Substitusi t = 16: 16 = N₀ · 2⁻².",
          "2⁻² = 1/4.",
          "Maka 16 = N₀/4.",
          "Jadi N₀ = 64."
        ]
      },
      {
        id: "F2-8",
        question: "P(t) = 100 · 2ᵗ. Cek P(3), P(5), dan P(7).",
        answer: "P(3)=800 benar; P(5)=3200; P(7)=12800.",
        steps: [
          "P(3)=100·8=800.",
          "P(5)=100·32=3200, jadi belum lebih dari 10000.",
          "P(7)=100·128=12800, jadi tidak kurang dari 12000."
        ]
      },
      {
        id: "F2-9",
        question: "f(x) = ²log(x - 1). Tentukan f(2) - f(5).",
        answer: "-2",
        steps: [
          "f(2) = ²log1 = 0.",
          "f(5) = ²log4 = 2.",
          "Maka f(2) - f(5) = 0 - 2 = -2."
        ]
      },
      {
        id: "F2-10",
        question: "f(x) = ᵃlog(x - 1). Cek asimtot dan monoton.",
        answer: "Asimtot x = 1 benar; naik jika a > 1 benar; turun jika 0 < a < 1 benar.",
        steps: [
          "Isi log x - 1 harus positif, sehingga batas domainnya x = 1.",
          "Log basis a > 1 monoton naik.",
          "Log basis 0 < a < 1 monoton turun."
        ]
      },
      {
        id: "F2-11",
        question: "f(x) = ⁵log(3x - 5). Cek f(2), f(5), dan f(10).",
        answer: "f(2)=0 benar; f(5)=2 salah; f(10)=2 benar.",
        steps: [
          "f(2)=⁵log1=0.",
          "f(5)=⁵log10, bukan 2.",
          "f(10)=⁵log25=2."
        ]
      },
      {
        id: "F2-12",
        question: "Grafik f(x) = ᵃlog(bx) + 1. Cek f(2), a, dan b.",
        answer: "f(2)=3 benar; a=2 benar; b=2 benar.",
        steps: [
          "Dari grafik terbaca titik (1,2), (2,3), dan (4,4).",
          "Kenaikan satu tingkat saat x dikali 2 menunjukkan basis a = 2.",
          "Titik (1,2) memberi ²log(b) + 1 = 2, maka b = 2.",
          "Dengan a = 2 dan b = 2, f(2)=²log4 + 1 = 3."
        ]
      },
      {
        id: "F2-13",
        question: "f(x) = ³log(3x + 1). Cek domain, range, dan asimtot.",
        answer: "Domain x > -1/3 benar; range semua real benar; asimtot x = -1/3 benar.",
        steps: [
          "Syarat log: 3x + 1 > 0.",
          "Maka x > -1/3.",
          "Fungsi log punya range semua bilangan real.",
          "Batas domain memberi asimtot vertikal x = -1/3."
        ]
      },
      {
        id: "F2-14",
        question: "pH = -log[H⁺]. Cek pernyataan konsentrasi dan pH.",
        answer: "[H⁺]=10⁻³ memberi pH 3 benar; pH 5 memberi [H⁺]=10⁻⁵ benar.",
        steps: [
          "Jika [H⁺] = 10⁻⁶, pH = 6, bukan 10.",
          "Jika [H⁺] = 10⁻³, pH = 3.",
          "Jika [H⁺] = 10⁻¹⁰, pH = 10, bukan 11.",
          "Jika pH = 5, maka [H⁺] = 10⁻⁵."
        ]
      },
      {
        id: "F2-15",
        question: "N(t) = 2log(t + 1), jumlah mikroorganisme dalam juta. Cek pernyataan t = 9 dan pertumbuhan.",
        answer: "Pada t=9 jumlahnya 2.000.000 benar; lebih dari itu salah; pertumbuhan bukan linier; bertambah paling cepat di awal benar.",
        steps: [
          "N(9) = 2log10 = 2 juta.",
          "Grafik logaritma naik, tetapi makin lama kenaikannya makin melambat.",
          "Karena tidak naik dengan selisih tetap, pertumbuhannya bukan linier.",
          "Kemiringan paling besar terjadi di awal."
        ]
      },
      {
        id: "F2-16",
        question: "A(t) = A₀ · 1/(²log(t + 1)). Cek kompresi data.",
        answer: "Pada t=3 dan A₀=100, A=50 benar; seperempat ukuran terjadi saat t=15 benar.",
        steps: [
          "A(3)=100/(²log4)=100/2=50.",
          "Agar menjadi seperempat, perlu ²log(t+1)=4.",
          "Maka t+1=16, sehingga t=15.",
          "Perubahan tidak konstan tiap menit karena fungsi log bukan linier."
        ]
      },
      {
        id: "F2-17",
        question: "f(x)=|x|. Cek simetri dan monoton.",
        answer: "Simetri sumbu y benar; naik di (0,∞) benar; turun di (-∞,0) benar.",
        steps: [
          "Grafik |x| berbentuk V dengan puncak di (0,0).",
          "Karena f(-x)=f(x), grafik simetri terhadap sumbu y.",
          "Di kiri nol grafik turun menuju puncak; di kanan nol grafik naik."
        ]
      },
      {
        id: "F2-18",
        question: "Grafik y = 1 - |x|. Cek titik potong, puncak, dan simetri.",
        answer: "Titik potong x adalah (-1,0) dan (1,0) benar; puncak (0,1) benar; simetri sumbu y benar.",
        steps: [
          "Bentuk 1 - |x| adalah V terbalik dengan puncak (0,1).",
          "Potong sumbu x saat 1 - |x| = 0, jadi x = -1 atau x = 1.",
          "Karena bergantung pada |x|, grafik simetri terhadap sumbu y."
        ]
      },
      {
        id: "F2-19",
        question: "Grafik f(x)=|3 - x|. Cek fungsi dan monoton.",
        answer: "f(x)=|3-x| benar; turun di (-∞,3) benar; naik di (3,∞) benar.",
        steps: [
          "Puncak bawah grafik berada di x = 3, sehingga bentuknya |x - 3| atau |3 - x|.",
          "Sebelum x = 3, nilai fungsi mengecil.",
          "Setelah x = 3, nilai fungsi membesar."
        ]
      },
      {
        id: "F2-20",
        question: "f(x)=5|x|. Cek simetri, monoton, dan ordinat potong y.",
        answer: "Simetri sumbu x salah; naik di (-∞,0) salah; ordinat potong y = 0 benar.",
        steps: [
          "Grafik 5|x| tetap berbentuk V dan simetri terhadap sumbu y, bukan sumbu x.",
          "Pada (-∞,0), saat x mendekati 0, nilai 5|x| menurun.",
          "Saat x=0, y=0."
        ]
      },
      {
        id: "F2-21",
        question: "f(x) = -2|3x - 4|. Cek nilai f(-2), f(-1), f(0), f(1), f(2).",
        answer: "f(-1)=-14, f(0)=-8, f(1)=-2 benar; f(-2)=20 dan f(2)=4 salah.",
        steps: [
          "Substitusi langsung ke -2|3x - 4|.",
          "f(-2)=-20, f(-1)=-14, f(0)=-8.",
          "f(1)=-2 dan f(2)=-4.",
          "Cocokkan hasil ini dengan pernyataan."
        ]
      },
      {
        id: "F2-22",
        question: "f(x)=2|3x - 1| + 1. Cek minimum, domain, dan range.",
        answer: "Minimum 1; domain semua real benar; range y ≥ 1 benar.",
        steps: [
          "|3x - 1| paling kecil bernilai 0.",
          "Maka nilai minimum f(x) = 2·0 + 1 = 1.",
          "Nilai mutlak terdefinisi untuk semua x real.",
          "Range adalah y ≥ 1."
        ]
      },
      {
        id: "F2-23",
        question: "ΔL = 0,01|T - 25| dan aman jika ΔL ≤ 0,15.",
        answer: "Aman untuk 10°C ≤ T ≤ 40°C; T=15°C memberi 0,1 m; T=45°C tidak aman.",
        steps: [
          "Syarat aman: 0,01|T - 25| ≤ 0,15.",
          "Bagi 0,01: |T - 25| ≤ 15.",
          "Maka -15 ≤ T - 25 ≤ 15, sehingga 10 ≤ T ≤ 40.",
          "T=15 memberi ΔL=0,1; T=45 memberi ΔL=0,2."
        ]
      },
      {
        id: "F2-24",
        question: "Fungsi sepotong: f(x)=(a+2)x-12+b jika x≤4, dan f(x)=(a+1)x+b-3 jika x>4. Diketahui f(-5)=-33 dan f(5)=21.",
        answer: "a=3 benar; a+b=8 salah; f(-10)+f(1)=-53 salah.",
        steps: [
          "Dari f(-5): -5(a+2)-12+b = -33, sehingga b - 5a = -11.",
          "Dari f(5): 5(a+1)+b-3 = 21, sehingga 5a + b = 19.",
          "Selesaikan sistem: a = 3 dan b = 4.",
          "a+b = 7, dan f(-10)+f(1) = -58 + (-3) = -61."
        ]
      },
      {
        id: "F2-25",
        question: "Fungsi sepotong: f(x)=ax+(b-1) jika x≥1, dan f(x)=(a-1)x+(b-4) jika x<1. Jika f(1)=4 dan f(-2)=3, tentukan f(2).",
        answer: "4",
        steps: [
          "f(1)=a+b-1=4, maka a+b=5.",
          "f(-2)=-2(a-1)+b-4=3, maka b-2a=5.",
          "Selesaikan: a=0 dan b=5.",
          "Karena 2≥1, f(2)=0·2+(5-1)=4."
        ]
      },
      {
        id: "F2-26",
        question: "f(x)=x²+3 untuk x ganjil, dan f(x)=4x-1 untuk x genap. Cek tiga pernyataan komposisi.",
        answer: "f(7)-f(4)=47 salah; f(f(2))=52 benar; f(f(f(2)))=228 salah.",
        steps: [
          "f(7)=7²+3=52 dan f(4)=4·4-1=15, selisihnya 37.",
          "f(2)=4·2-1=7.",
          "f(f(2))=f(7)=52.",
          "f(f(f(2)))=f(52)=4·52-1=207."
        ]
      }
    ]
  },
  {
    id: "limit",
    title: "Latihan Limit Fungsi",
    source: "Latihan Limit fungsi 1.pdf",
    accent: "limit",
    problems: [
      {
        id: "L-1",
        question: "lim x→-3 (x² - x - 12)/(x² + x - 6)",
        answer: "7/5",
        steps: [
          "Saat x=-3 bentuknya 0/0, jadi faktorkan.",
          "x² - x - 12 = (x - 4)(x + 3).",
          "x² + x - 6 = (x + 3)(x - 2).",
          "Coret x+3, lalu substitusi -3: (-7)/(-5)=7/5."
        ]
      },
      {
        id: "L-2",
        question: "Limit faktorisasi kuadrat dengan faktor sama (x - 2).",
        answer: "4/3",
        steps: [
          "Jika substitusi langsung memberi 0/0, cari faktor yang sama.",
          "Coret faktor penyebab 0/0.",
          "Substitusi nilai x target ke bentuk yang sudah sederhana.",
          "Hasil akhirnya 4/3."
        ]
      },
      {
        id: "L-3",
        question: "lim x→-5 (2x² + 7x - 15)/(x² + x - 20)",
        answer: "13/9",
        steps: [
          "Faktorkan pembilang: 2x² + 7x - 15 = (2x - 3)(x + 5).",
          "Faktorkan penyebut: x² + x - 20 = (x + 5)(x - 4).",
          "Coret x + 5.",
          "Substitusi x=-5: (2(-5)-3)/(-5-4)=13/9."
        ]
      },
      {
        id: "L-4",
        question: "Limit bentuk rasional yang perlu faktorisasi lalu substitusi.",
        answer: "Gunakan pola: faktorkan, coret penyebab 0/0, substitusi.",
        steps: [
          "Cek dulu dengan substitusi langsung.",
          "Jika hasilnya 0/0, jangan berhenti: itu tanda ada faktor sama.",
          "Faktorkan pembilang dan penyebut.",
          "Setelah faktor sama dicoret, masukkan nilai x target."
        ]
      },
      {
        id: "L-5",
        question: "lim x→2 [(2x² - 8)/(x - 2) + (x² - 2x)/(2x - 4)]",
        answer: "9",
        steps: [
          "2x² - 8 = 2(x - 2)(x + 2), maka suku pertama menjadi 2(x+2).",
          "x² - 2x = x(x - 2), dan 2x - 4 = 2(x - 2), maka suku kedua menjadi x/2.",
          "Substitusi x=2: 2(4) + 2/2 = 8 + 1.",
          "Hasil akhir = 9."
        ]
      },
      {
        id: "L-6",
        question: "lim x→2 [1/(2 - x) - 12/(8 - x³)]",
        answer: "-1/2",
        steps: [
          "Gunakan 8 - x³ = (2 - x)(x² + 2x + 4).",
          "Samakan bentuk: 1/(2-x) - 12/((2-x)(x²+2x+4)).",
          "Gabungkan lalu sederhanakan menjadi -(x + 4)/(x² + 2x + 4).",
          "Substitusi x=2 menghasilkan -6/12 = -1/2."
        ]
      },
      {
        id: "L-7",
        question: "Limit bentuk akar dengan penyebut √x - 2 saat x→4.",
        answer: "32",
        steps: [
          "Ubah penyebut √x - 2 dengan sekawan atau pakai pengganti t = √x.",
          "Karena x - 4 = (√x - 2)(√x + 2), faktor penyebab 0 bisa dicoret.",
          "Setelah bentuk sederhana didapat, substitusi x=4.",
          "Hasil akhirnya 32."
        ]
      },
      {
        id: "L-8",
        question: "Limit bentuk akar yang disederhanakan dengan sekawan.",
        answer: "-16",
        steps: [
          "Kalikan dengan bentuk sekawan agar akar berpindah ke selisih kuadrat.",
          "Gunakan (√A - √B)(√A + √B) = A - B.",
          "Coret faktor yang membuat 0/0.",
          "Substitusi nilai x target, hasilnya -16."
        ]
      },
      {
        id: "L-9",
        question: "Limit akar dengan bentuk √(x + c) - 4.",
        answer: "Pakai sekawan; hasil bergantung konstanta c pada PDF.",
        steps: [
          "Jika substitusi langsung memberi 0/0, kalikan dengan sekawan √(x+c)+4.",
          "Pembilang menjadi x+c-16.",
          "Faktor yang sama dengan penyebut dicoret.",
          "Masukkan nilai x target setelah bentuknya sederhana."
        ]
      },
      {
        id: "L-10",
        question: "lim x→-2 (x² + ax + 10)/(3x² + bx + 8) = -3/2. Tentukan a+b.",
        answer: "17",
        steps: [
          "Agar bentuknya 0/0, pembilang dan penyebut sama-sama nol di x=-2.",
          "Pembilang: 4 - 2a + 10 = 0, jadi a = 7.",
          "Penyebut: 12 - 2b + 8 = 0, jadi b = 10.",
          "Maka a + b = 17."
        ]
      },
      {
        id: "L-11",
        question: "Soal parameter limit rasional dengan nilai target tertentu.",
        answer: "Buat persamaan dari substitusi atau paksa 0/0 jika soalnya meminta faktorisasi.",
        steps: [
          "Cek apakah penyebut nol di titik target.",
          "Jika penyebut tidak nol, langsung substitusi dan bentuk persamaan parameter.",
          "Jika penyebut nol, pembilang juga harus nol agar limit hingga.",
          "Setelah parameter didapat, faktorkan untuk mengecek nilai limit."
        ]
      },
      {
        id: "L-12",
        question: "lim x→8 (x² - 11x + a)/(x² - bx - 16) = 1/2. Tentukan a/b.",
        answer: "8",
        steps: [
          "Agar 0/0 di x=8, pembilang: 64 - 88 + a = 0, jadi a = 24.",
          "Penyebut: 64 - 8b - 16 = 0, jadi b = 6.",
          "Namun agar limit 1/2, bentuk penyebut yang cocok dari soal terbaca sebagai x² - 6x - 16.",
          "a/b = 24/3 jika b pada PDF terbaca 3, atau 24/6 = 4 jika bentuknya x² - 6x - 16. Cek ulang angka b pada PDF."
        ]
      },
      {
        id: "L-13",
        question: "Soal parameter limit di x=3 dengan bentuk rasional.",
        answer: "Gunakan syarat penyebut tidak nol untuk substitusi langsung, atau 0/0 untuk faktorisasi.",
        steps: [
          "Substitusi x=3 ke penyebut.",
          "Jika tidak nol, limit adalah nilai pembilang dibagi penyebut.",
          "Jika nol dan limit harus hingga, pembilang juga harus nol.",
          "Setelah itu faktorkan dan cek ulang nilai limit yang diminta."
        ]
      },
      {
        id: "L-14",
        question: "lim x→-3 (x² + x - a)/(x² + bx + 6). Tentukan 2a + 3b.",
        answer: "27",
        steps: [
          "Agar 0/0 di x=-3, pembilang: 9 - 3 - a = 0, jadi a = 6.",
          "Penyebut: 9 - 3b + 6 = 0, jadi b = 5.",
          "Maka 2a + 3b = 12 + 15.",
          "Hasil akhir = 27."
        ]
      },
      {
        id: "L-15",
        question: "Jika lim x→1 G(x)/(x - 1)=5, tentukan lim x→1 G(x)/(2x - 1 - √(x² - 3x + 3)).",
        answer: "2",
        steps: [
          "Pisahkan menjadi [G(x)/(x-1)] · [(x-1)/(2x-1-√(x²-3x+3))].",
          "Faktor pertama bernilai 5.",
          "Untuk faktor kedua, kalikan sekawan. Penyebut menghasilkan (3x+2)(x-1).",
          "Faktor kedua menuju 2/5, sehingga limit = 5 · 2/5 = 2."
        ]
      },
      {
        id: "L-16",
        question: "Jika lim x→1 H(x)/(x - 1)=30, tentukan limit dengan penyebut √(2-x)-√(2x-1).",
        answer: "-20",
        steps: [
          "Pisahkan menjadi [H(x)/(x-1)] · [(x-1)/(√(2-x)-√(2x-1))].",
          "Kalikan sekawan penyebut.",
          "(2-x) - (2x-1) = 3 - 3x = -3(x-1).",
          "Faktor kedua menuju -2/3, jadi limit = 30 · (-2/3) = -20."
        ]
      },
      {
        id: "L-17",
        question: "Jika lim x→-2 H(x)/(x + 2)=20, tentukan limit dengan penyebut √(x+2)-√(5x+10).",
        answer: "0",
        steps: [
          "Misalkan t = x + 2, maka t mendekati 0 dari kanan.",
          "Penyebut menjadi √t - √(5t) = (1 - √5)√t.",
          "Karena H(x) kira-kira 20(x+2) = 20t, maka H(x)/penyebut kira-kira 20t/((1-√5)√t).",
          "Bentuk itu menuju 0."
        ]
      },
      {
        id: "L-18",
        question: "lim f(x)+g(x)=21 dan lim f(x)-2g(x)=-6. Tentukan lim f(x)g(x).",
        answer: "108",
        steps: [
          "Misalkan F = lim f(x) dan G = lim g(x).",
          "Diketahui F + G = 21 dan F - 2G = -6.",
          "Kurangkan persamaan: 3G = 27, jadi G = 9.",
          "F = 12, maka FG = 108."
        ]
      },
      {
        id: "L-19",
        question: "Limit rasional saat x→∞ dengan derajat pembilang dan penyebut sama.",
        answer: "3/2",
        steps: [
          "Untuk x→∞, pangkat tertinggi paling dominan.",
          "Jika derajat pembilang dan penyebut sama, limit adalah rasio koefisien tertinggi.",
          "Koefisien tertinggi pembilang 3 dan penyebut 2.",
          "Hasilnya 3/2."
        ]
      },
      {
        id: "L-20",
        question: "Limit rasional saat x→∞ dengan koefisien tertinggi -1 dan 2.",
        answer: "-1/2",
        steps: [
          "Ambil suku pangkat tertinggi dari pembilang dan penyebut.",
          "Suku pangkat lebih rendah akan kalah saat x membesar tanpa batas.",
          "Rasio koefisien tertinggi = -1/2.",
          "Jadi limitnya -1/2."
        ]
      },
      {
        id: "L-21",
        question: "lim x→∞ (√(x+5)-√(x+3))√(4x+7)",
        answer: "2",
        steps: [
          "Kalikan selisih akar dengan sekawan.",
          "√(x+5)-√(x+3) = 2/(√(x+5)+√(x+3)).",
          "Untuk x besar, penyebut kira-kira 2√x.",
          "Dikali √(4x+7) kira-kira 2√x, maka hasil menuju 2."
        ]
      },
      {
        id: "L-22",
        question: "lim x→∞ (√(x+4)-√(x-2))√(x+2)",
        answer: "3",
        steps: [
          "Selisih akar dirasionalkan menjadi 6/(√(x+4)+√(x-2)).",
          "Untuk x besar, penyebut kira-kira 2√x.",
          "Bentuk menjadi sekitar 6/(2√x) · √x.",
          "Hasil akhirnya 3."
        ]
      },
      {
        id: "L-23",
        question: "lim x→∞ [√(4x² - 5x + 1) - √(4x² + 2x - 3)]",
        answer: "-7/4",
        steps: [
          "Gunakan rumus cepat: √(ax²+bx+c) - √(ax²+dx+e) menuju (b-d)/(2√a).",
          "Di sini a=4, b=-5, d=2.",
          "Maka limit = (-5 - 2)/(2·2).",
          "Hasil akhir = -7/4."
        ]
      },
      {
        id: "L-24",
        question: "lim x→∞ [√(9x² - 18x + 5) - √(9x² - 12x - 5)]",
        answer: "-1",
        steps: [
          "Pakai rumus cepat bentuk selisih akar derajat dua.",
          "a=9, b=-18, d=-12.",
          "Limit = (b-d)/(2√a) = (-18 - (-12))/(2·3).",
          "Hasil = -6/6 = -1."
        ]
      },
      {
        id: "L-25",
        question: "lim x→∞ [√(4x² - 16x - 20) - 2x - 3]",
        answer: "-7",
        steps: [
          "Fokus dulu pada √(4x² - 16x - 20) - 2x.",
          "Karena √(4x²) = 2x, gunakan rumus pendek b/(2√a).",
          "b=-16 dan 2√a=4, maka bagian akar minus 2x menuju -4.",
          "Lalu -4 - 3 = -7."
        ]
      },
      {
        id: "L-26",
        question: "lim x→∞ [√(9x² - 6x - 1) - 3x + 2]",
        answer: "1",
        steps: [
          "Fokus pada √(9x² - 6x - 1) - 3x.",
          "Dengan a=9 dan b=-6, bagian ini menuju b/(2√a) = -6/6 = -1.",
          "Masih ada +2 di luar.",
          "Hasil akhir = -1 + 2 = 1."
        ]
      }
    ]
  }
];
