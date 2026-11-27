
export const classes = [
  {
    id: 1,
    name: "Weight Training",
    description: "Latihan beban untuk meningkatkan kekuatan dan kebugaran tubuh.",
    icon: "🏋️",
  },
  {
    id: 2,
    name: "Cardio Training",
    description: "Latihan untuk meningkatkan stamina dan kesehatan jantung.",
    icon: "🏃",
  },
  {
    id: 3,
    name: "Yoga",
    description: "Latihan untuk meningkatkan fleksibilitas dan keseimbangan.",
    icon: "🧘",
  },
  {
    id: 4,
    name: "HIIT Workout",
    description: "Latihan interval dengan intensitas yang bervariasi.",
    icon: "🔥",
  },
];

export const memberships = [
  {
    id: 1,
    name: "Basic",
    price: "150.000",
    duration: "Bulan",
    features: [
      "Akses semua alat gym",
      "Ruang ganti",
      "Akses gym reguler",
    ],
  },
  {
    id: 2,
    name: "Premium",
    price: "250.000",
    duration: "Bulan",
    popular: true,
    features: [
      "Semua fasilitas Basic",
      "Kelas fitness",
      "Konsultasi trainer",
      "Loker pribadi",
    ],
  },
  {
    id: 3,
    name: "Pro",
    price: "400.000",
    duration: "Bulan",
    features: [
      "Semua fasilitas Premium",
      "Personal trainer",
      "Program latihan pribadi",
      "Konsultasi kebugaran",
    ],
  },
];

export const trainers = [
  {
    id: 1,
    name: "Alex Johnson",
    specialty: "Weight Training",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600",
  },
  {
    id: 2,
    name: "Sarah Williams",
    specialty: "Fitness Coach",
    image:
      "https://images.unsplash.com/photo-1549476464-37392f717541?w=600",
  },
  {
    id: 3,
    name: "Michael Brown",
    specialty: "Personal Trainer",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
  },
];
