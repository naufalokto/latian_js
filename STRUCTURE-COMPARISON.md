# 📁 Perbandingan Struktur Folder: Project Latihan vs Aplikasi Enterprise (Adiraku)

Dokumen ini membandingkan struktur folder project latihan dengan struktur umum aplikasi enterprise seperti Adiraku.

---

## 📂 Struktur Project Latihan Saat Ini

```
latian_js/
├── backend/
│   ├── config/          # Konfigurasi (database.js)
│   ├── controllers/     # Business logic (kosong)
│   ├── database/        # SQL scripts (init.sql)
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models (kosong)
│   ├── routes/          # API routes (users.js)
│   ├── server.js        # Entry point
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components (kosong)
│   │   ├── pages/       # Page components
│   │   ├── App.js       # Main app
│   │   └── index.js     # Entry point
│   ├── public/
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── Jenkinsfile.example
└── README.md
```

---

## 🏢 Struktur Umum Aplikasi Enterprise (Seperti Adiraku)

### Struktur Backend Enterprise:

```
backend/
├── src/
│   ├── config/          # Konfigurasi (database, env, dll)
│   ├── controllers/     # Business logic
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── services/        # Business services layer
│   ├── utils/           # Utility functions
│   ├── validators/      # Input validation
│   ├── constants/       # Constants
│   ├── types/           # TypeScript types (jika pakai TS)
│   └── app.js           # Express app setup
│
├── tests/               # Unit & integration tests
│   ├── unit/
│   └── integration/
│
├── migrations/          # Database migrations
├── seeds/               # Database seeds
├── scripts/            # Utility scripts
├── docs/               # API documentation
├── .env.example
├── .gitignore
├── package.json
├── Dockerfile
└── server.js            # Entry point
```

### Struktur Frontend Enterprise:

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   ├── common/      # Common components (Button, Input, dll)
│   │   ├── layout/      # Layout components (Header, Footer, Sidebar)
│   │   └── features/    # Feature-specific components
│   │
│   ├── pages/           # Page components
│   │   ├── Home/
│   │   ├── Users/
│   │   └── Dashboard/
│   │
│   ├── hooks/           # Custom React hooks
│   ├── services/         # API services
│   ├── store/           # State management (Redux/Zustand)
│   ├── utils/           # Utility functions
│   ├── constants/       # Constants
│   ├── types/           # TypeScript types
│   ├── styles/          # Global styles
│   ├── assets/          # Images, fonts, dll
│   ├── App.js           # Main app
│   └── index.js         # Entry point
│
├── public/
├── tests/               # Tests
├── .env.example
├── .gitignore
├── package.json
└── Dockerfile
```

---

## 🔍 Perbandingan Detail

### ✅ Yang Sudah Sesuai:

1. **Backend Structure**
   - ✅ `config/` - Konfigurasi
   - ✅ `controllers/` - Business logic (folder ada, tapi kosong)
   - ✅ `models/` - Database models (folder ada, tapi kosong)
   - ✅ `routes/` - API routes
   - ✅ `middleware/` - Custom middleware
   - ✅ `database/` - SQL scripts

2. **Frontend Structure**
   - ✅ `src/pages/` - Page components
   - ✅ `src/components/` - Reusable components (folder ada, tapi kosong)
   - ✅ `src/App.js` - Main app
   - ✅ `public/` - Static files

3. **Root Level**
   - ✅ `docker-compose.yml` - Docker setup
   - ✅ `Jenkinsfile.example` - CI/CD
   - ✅ `README.md` - Documentation

### ⚠️ Yang Perlu Ditambahkan untuk Enterprise:

#### Backend:
1. **`services/`** - Business services layer (penting!)
2. **`tests/`** - Unit & integration tests
3. **`migrations/`** - Database migrations (bukan hanya init.sql)
4. **`utils/`** - Utility functions
5. **`validators/`** - Input validation (terpisah dari middleware)
6. **`constants/`** - Constants
7. **`docs/`** - API documentation (Swagger/OpenAPI)

#### Frontend:
1. **`hooks/`** - Custom React hooks
2. **`services/`** - API services (terpisah dari components)
3. **`store/`** - State management (jika pakai Redux/Zustand)
4. **`utils/`** - Utility functions
5. **`constants/`** - Constants
6. **`styles/`** - Global styles (bukan hanya di components)
7. **`assets/`** - Images, fonts, dll
8. **`tests/`** - Tests

---

## 🎯 Rekomendasi untuk Menyesuaikan dengan Adiraku

### Step 1: Tanyakan Struktur Adiraku
```bash
# Tanyakan ke senior/lead di Adira:
1. Bagaimana struktur folder di Adiraku?
2. Apakah ada folder khusus untuk services?
3. Bagaimana struktur frontend components?
4. Apakah ada folder untuk tests?
```

### Step 2: Tambahkan Folder yang Umum di Enterprise

#### Backend - Tambahkan:
```
backend/
├── services/        # Business logic layer
├── tests/           # Tests
├── migrations/      # Database migrations
├── utils/           # Utilities
└── validators/      # Validators
```

#### Frontend - Tambahkan:
```
frontend/src/
├── hooks/           # Custom hooks
├── services/        # API services
├── utils/           # Utilities
├── constants/       # Constants
└── assets/          # Assets
```

### Step 3: Reorganize (Opsional)

Jika Adiraku menggunakan struktur berbeda, sesuaikan:
- Mungkin pakai `features/` folder untuk feature-based structure
- Mungkin pakai `modules/` untuk modular structure
- Mungkin ada folder `shared/` untuk shared code

---

## 📋 Checklist untuk Menyesuaikan

### Backend:
- [ ] Tambah folder `services/`
- [ ] Tambah folder `tests/`
- [ ] Tambah folder `migrations/`
- [ ] Tambah folder `utils/`
- [ ] Tambah folder `validators/`
- [ ] Setup testing framework (Jest/Mocha)
- [ ] Setup migration tool (node-pg-migrate/Knex)

### Frontend:
- [ ] Tambah folder `hooks/`
- [ ] Tambah folder `services/` untuk API calls
- [ ] Tambah folder `utils/`
- [ ] Tambah folder `constants/`
- [ ] Tambah folder `assets/`
- [ ] Setup state management (jika perlu)
- [ ] Setup testing (Jest/React Testing Library)

---

## 💡 Tips

1. **Tanyakan Dulu**: Sebelum mengubah struktur, tanyakan ke senior di Adira tentang struktur Adiraku
2. **Mulai Kecil**: Tambahkan folder sesuai kebutuhan, jangan langsung semua
3. **Ikuti Konvensi**: Jika Adiraku punya konvensi khusus, ikuti itu
4. **Dokumentasikan**: Tulis dokumentasi tentang struktur folder

---

## 🔗 Referensi

- Struktur umum Node.js: https://github.com/goldbergyoni/nodebestpractices
- Struktur umum React: https://reactjs.org/docs/faq-structure.html
- Clean Architecture: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html

---

**Catatan**: Struktur ini adalah struktur umum. Struktur Adiraku mungkin berbeda. 
**Yang terbaik**: Tanyakan langsung ke senior/lead di Adira tentang struktur yang digunakan.
