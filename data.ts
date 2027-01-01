// Each conversation has four messages followed by a safety tip.
export const chats = [
  {
    sender: "Bank Awan",
    flags: [1, 3],
    lines: [
      ["Selamat pagi.", "Good morning."],
      ["Akaun dibekukan dalam 2 minit!", "Account freezes in 2 minutes!"],
      ["Ini mesej khidmat pelanggan.", "This is customer support."],
      ["Balas dengan kod OTP anda.", "Reply with your OTP."],
      [
        "Jangan beri OTP walaupun didesak. Hubungi bank sendiri.",
        "Don’t let pressure rush you into sharing an OTP. Call the bank directly.",
      ],
    ],
  },
  {
    sender: "Pos Kilat",
    flags: [0, 2],
    lines: [
      ["Pasang fail Jejak.apk ini.", "Install this Track.apk file."],
      ["Bungkusan anda di Johor Bahru.", "Your parcel is in Johor Bahru."],
      ["Matikan perlindungan telefon dulu.", "Disable phone protection first."],
      ["Penghantaran pada hari Isnin.", "Delivery is on Monday."],
      [
        "Jangan pasang fail daripada mesej atau matikan perlindungan.",
        "Never install files from unexpected chats or disable protection.",
      ],
    ],
  },
  {
    sender: "Kak Mira",
    flags: [1, 2],
    lines: [
      ["Dik, ini kakak.", "Hey, it’s your sister."],
      ["Jangan telefon untuk semak!", "Don’t call to check!"],
      ["Hantar RM300 sekarang juga!", "Send RM300 immediately!"],
      ["Kakak di kedai.", "I’m at the shop."],
      [
        "Desakan dan larangan menelefon mencurigakan. Hubungi nombor biasa kakak.",
        "Urgency and blocking checks are red flags. Call her usual number.",
      ],
    ],
  },
  {
    sender: "Mega Bonus",
    flags: [0, 3],
    lines: [
      [
        "Tak masuk pertandingan pun menang RM500!",
        "You won RM500 without entering!",
      ],
      ["Acara kami pada hari Sabtu.", "Our event is on Saturday."],
      ["Ini pasukan promosi.", "This is the promotions team."],
      ["Bayar RM50 untuk tebus hadiah.", "Pay RM50 to claim your prize."],
      [
        "Hadiah tanpa penyertaan dan bayaran awal ialah tanda penipuan.",
        "An unexpected prize and an upfront fee are warning signs.",
      ],
    ],
  },
  {
    sender: "Kerja Ceria",
    flags: [2, 3],
    lines: [
      ["Kami mencari pekerja sambilan.", "We’re hiring part-time staff."],
      ["Waktu kerja fleksibel.", "Working hours are flexible."],
      ["RM900 untuk satu tanda suka!", "RM900 for one like!"],
      ["Bayar deposit sebelum mula.", "Pay a deposit before starting."],
      [
        "Elakkan kerja yang menjanjikan gaji melampau atau meminta deposit.",
        "Avoid jobs promising extreme pay or asking for deposits.",
      ],
    ],
  },
  {
    sender: "Kedai Ria",
    flags: [0, 1],
    lines: [
      ["Rahsiakan hal ini daripada bank!", "Keep this secret from your bank!"],
      [
        "Hantar gambar depan dan belakang kad bank.",
        "Send photos of both sides of your bank card.",
      ],
      ["Pesanan anda berwarna biru.", "Your order is blue."],
      ["Kami buka hingga jam enam.", "We’re open until six."],
      [
        "Jangan kongsi gambar kad. Permintaan merahsiakan urusan daripada bank mencurigakan.",
        "Keep card photos private. A seller should never demand secrecy from your bank.",
      ],
    ],
  },
];
export const permissions = [
  ["Kamera", "Camera"],
  ["Mikrofon", "Microphone"],
  ["Lokasi", "Location"],
  ["Kenalan", "Contacts"],
];
export const apps = [
  {
    title: "SnapCat",
    task: ["Ambil swafoto tanpa bunyi.", "Take a silent selfie."],
    allow: [0],
  },
  {
    title: "Suara",
    task: ["Rakam nota suara sahaja.", "Record a voice memo only."],
    allow: [1],
  },
  {
    title: "Jom Jalan",
    task: [
      "Cari kedudukan GPS anda pada peta.",
      "Find your GPS position on a map.",
    ],
    allow: [2],
  },
  {
    title: "VideoKita",
    task: ["Rakam video dengan suara anda.", "Record a video with your voice."],
    allow: [0, 1],
  },
  {
    title: "Eagle Chat",
    task: [
      "Panggil semua kenalan melalui audio menggunakan senarai telefon.",
      "Start an audio call with everyone in your phone’s contact list.",
    ],
    allow: [1, 3],
  },
  {
    title: "JejakFoto",
    task: [
      "Ambil foto dan tambah lokasi GPS semasa.",
      "Take a photo and tag your current GPS location.",
    ],
    allow: [0, 2],
  },
];
