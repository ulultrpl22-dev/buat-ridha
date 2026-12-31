// SEMUA TULISAN ADA DI SINI. Ganti teks di antara tanda kutip, simpan, lalu refresh web-nya.
const ISI = {
  sambutan: {
    judul: "Selamat datang, Ridha yang lantam!",
    teks: "Ada sesuatu buat kamu di dalam. Simpan dulu ngeluhnya. Tapi enak aja langsung masuk. Jawab dulu empat pertanyaan ini, biar ketahuan kamu beneran kenal kami atau cuma numpang lantam.",
    tombol: "Siap, siapa takut"
  },

  // benar: true = jawaban yang betul. "balasan" muncul setelah pilihan itu diklik.
  pertanyaan: [
    {
      tanya: "Apa sebutan Ulul untuk Ridha?",
      pilihan: [
        { teks: "Si cantik", balasan: "Ga mungkin Ulul memuji Ridha." },
        { teks: "Mba Ridha", balasan: "Kesopanan. Ulul ga sesopan itu ke kamu." },
        { teks: "Orang Lampung", benar: true, balasan: "Betul! Siapa lagi kalau bukan si orang Lampung." },
        { teks: "Ridha ajah", balasan: "Kurang kreatif. Ingat-ingat asalmu dari mana." }
      ]
    },
    {
      tanya: "Apa yang suka dilakukan Ridha ke Mba Anya?",
      pilihan: [
        { teks: "Mentraktir makan siang tiap hari", balasan: "Mba Anya juga maunya begitu. Sayangnya bukan." },
        { teks: "Nyenggol-nyenggol kalau ada orang yang Ridha ga suka", benar: true, balasan: "Betul! Lengan Mba Anya saksinya." },
        { teks: "Memuji dengan suara lembut", balasan: "Suara lembut? Ridha? Coba lagi." },
        { teks: "Duduk diam dengan tenang", balasan: "Ridha diam itu belum pernah terjadi." }
      ]
    },
    {
      tanya: "Apa yang disukai Mba Alin?",
      pilihan: [
        { teks: "Air putih hangat", balasan: "Terlalu sehat buat Mba Alin." },
        { teks: "Teh manis", balasan: "Udah dekat, sama-sama diminum. Tapi yang ini lebih hitam." },
        { teks: "Jus buah", balasan: "Bukan. Petunjuk: perutnya protes pun tetap diminum." },
        { teks: "Kopi", benar: true, balasan: "Betul! Mau mencret, tsunami, angin ribut, Mba Alin tetap bakal minum kopi." }
      ]
    },
    {
      tanya: "Siapa yang paling kecil di antara Hi Five?",
      pilihan: [
        { teks: "Mba Anya", balasan: "Kebalik! Mba Anya malah yang paling tua." },
        { teks: "Mba Alin", balasan: "Bukan. Mba Alin itu persis di bawah Mba Anya." },
        { teks: "Aisyah", benar: true, balasan: "Betul! Aisyah si paling bungsu." },
        { teks: "Ulul", balasan: "Hampir! Ulul masih di atas Aisyah." }
      ]
    }
  ],

  surat: {
    judul: "Sebentar, tapi membekas",
    isi: [
      "Ridha, sekarang bercandanya kami simpan dulu sebentar, ya.",
      "Kita ini sebenarnya jauh berbeda. Kamu dan Ulul dari Sumatera, ngomong biasa saja kedengarannya kayak lagi berantem. Anya, Alin, dan Aisyah dari Jakarta, yang dua di antaranya malah ngomongnya pelan sekali. Bahasanya beda, nadanya beda, volumenya apalagi. Tapi entah bagaimana, kita berlima bisa duduk bareng dan merasa cocok.",
      "Kami hafal keluhanmu. Kami hafal nada suaramu waktu mulai cerita soal orang yang kamu ga suka, lengkap dengan makiannya. Kami ketawa, kami geleng-geleng kepala. Tapi kami juga tahu, orang cuma berani sejujur itu di tempat yang dia rasa aman. Terima kasih sudah merasa aman di antara kami.",
      "Kamu juga orang yang paling susah diajak pergi bareng. Ada saja kegiatanmu di luar. Dulu kami suka protes. Sekarang kami malah bersyukur untuk setiap kali kamu bisa ikut, karena ternyata jumlahnya memang ga banyak, dan semuanya kami ingat.",
      "Besok kantor pasti lebih tenang. Ga ada yang ngomel, ga ada yang adu bacot, ga ada yang tiba-tiba nyenggol. Dulu mungkin kami pernah minta kamu pelan sedikit. Sekarang kami rela berisik lagi, asal kamu masih di sini.",
      "Di tempat baru nanti, mungkin ada yang kaget dengar cara bicaramu. Jangan buru-buru mengecilkan diri. Beri mereka waktu, seperti kami dulu. Nanti mereka juga akan tahu, di balik suara yang lantam itu ada hati yang gampang disayang.",
      "Kamu memang cuma sebentar di kantor ini. Tapi di hati kami, kamu ga pernah sebentar."
    ],
    penutup: "Dari kami yang akan selalu menyisakan tempat untukmu: Anya, Alin, Ulul, Aisyah"
  },

  // Foto wajah (opsional): simpan di folder foto dengan nama sesuai "foto", misalnya anya.jpg
  ucapan: [
    { nama: "Mba Anya", foto: "anya", teks: "Dha, dari semua orang di sini, kamu paling banyak cerita ke aku. Yang bikin kesal, yang bikin capek, sampai yang cuma perlu dikeluarkan biar lega. Mungkin aku ga selalu punya jawabannya, tapi aku senang kamu memilih aku buat dengar. Nanti kalau ada orang yang kamu ga suka lewat, lenganku pasti nunggu disenggol. Kita ga sekantor lagi, tapi tempat ceritamu ga ikut pindah. Telepon aku kapan saja. Aku masih mau dengar semuanya." },
    { nama: "Mba Alin", foto: "alin", teks: "Ridha, aku tahu kamu suka segan sama aku. Mungkin karena aku ngomongnya pelan, jadi kamu ikut menahan suara. Padahal diam-diam aku senang kalau kamu lagi rame. Aku memang ga banyak bicara, jadi mungkin kamu ga pernah tahu ini: aku sayang sama kamu, dan aku bakal kehilangan. Lain kali kita ketemu, jangan segan lagi, ya. Duduk saja, cerita sekeras yang kamu mau. Kopinya biar aku yang siapkan." },
    { nama: "Ulul", foto: "ulul", teks: "Woi, orang Lampung! Di kantor ini cuma samamu lah mba aku bisa adu bacot, yang lain mana ada yang tahan. Orang dengar kita ribut kek musuhan, padahal ya gitu lah cara kita akrab. Sama-sama orang Sumatera kita, mba. Dengar suara mba yang lantam itu, rasanya kek lagi di kampung sendiri. Habis ini sama siapa lagi aku mau ribut, mba? Katanya kan aku ga mungkin memuji mba. Ya udah, sekali ini aja, dengar baik-baik: orang baik nya mba ini. Rindu kali lah aku nanti samamu, mba. Udah, jangan nangis pula. Jelek kali." },
    { nama: "Aisyah", foto: "aisyah", teks: "Mba Ridha, aku tahu Mba suka segan sama aku karena aku orangnya pelan. Mba yang selantam itu, tapi ke aku selalu lebih hati-hati. Mungkin Mba kira aku ga sadar. Aku sadar, Mba, dan buatku itu manis sekali. Aku ga pandai ngomong panjang, jadi aku titip lewat tulisan ini: terima kasih sudah jadi kakak yang rame dan lembut dengan cara Mba sendiri. Semoga di tempat baru, ada yang menjaga perasaan Mba seperti Mba menjaga perasaanku." }
  ],

  // Kalimat terakhir, di bawah semua foto
  pesanTerakhir: "Pergilah sejauh yang kamu mau, Ridha. Hi Five tetap berlima.",

  // Lagu penuh dari Bandcamp resmi Novo Amor, mulai dari Colourway.
  laguPenuh: "https://bandcamp.com/EmbeddedPlayer/album=48943485/size=small/bgcol=ffffff/linkcol=5a0f2b/track=606112969/transparent=true/",
  ajakanLagu: "Nyalakan lagunya dulu: tekan tombol play di paling bawah layar.",

  // Cadangan kalau bar lagu tidak ditekan. Cuplikan resmi dari Apple Music (masing-masing 30 detik), diputar berurutan lalu berulang.
  laguCuplikan: [
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fa/9e/ba/fa9eba70-2342-6243-0617-db2be2974277/mzaf_10161586659840346903.plus.aac.p.m4a" /* Colourway */,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/53/50/d3/5350d394-9ce3-5da9-6652-32db3e2f703d/mzaf_18303628662801241168.plus.aac.p.m4a" /* Anchor */,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/6d/9c/d86d9c7a-c145-fc61-3ce3-f081203b9eed/mzaf_7485893095848221810.plus.aac.p.m4a" /* Carry You */,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/d3/25/02d3258c-85d0-6aa5-cca5-e7c0304a79bd/mzaf_7945686092310434051.plus.aac.p.m4a" /* Embody Me */
  ],
  sumberLagu: "Lagu: Colourway, Anchor, Carry You, dan Embody Me oleh Novo Amor.",
  linkLagu: "https://music.apple.com/id/album/colourway/1672226910?i=1672227406",

  // Foto bareng: simpan di folder foto dengan nama 1.jpg, 2.jpg, 3.jpg, dan seterusnya (maksimal 30).
  // Keterangan opsional, urut sesuai nomor foto. Contoh: ["Makan siang pertama", "Hi Five lengkap"]
  judulFoto: "Hi Five, lengkap berlima",
  keteranganFoto: []
};
