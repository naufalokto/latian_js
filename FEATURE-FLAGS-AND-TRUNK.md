# Feature Flags & Trunk

## Feature Flags

Fitur di aplikasi bisa dihidupkan/matikan via **environment variables** tanpa ubah kode.

### Backend (Node.js)

- **Lokasi:** `backend/config/featureFlags.js`
- **Env:** `FEATURE_NAMA_FEATURE=true` atau `false` (default: false)
- **Endpoint:** `GET /api/config/features` → JSON berisi semua flag untuk frontend

Contoh di `backend/.env` (atau salin dari `backend/.env.example` jika ada):

```env
FEATURE_SEARCH_CONTACT=true
FEATURE_USERS=true
```

Untuk frontend build-time fallback (opsional): di `frontend/.env` bisa set `REACT_APP_FEATURE_SEARCH_CONTACT=true` dan `REACT_APP_FEATURE_USERS=true`.

Menambah flag baru: edit `backend/config/featureFlags.js`, tambah properti baru dan baca dari `process.env.FEATURE_NAMA_BARU`.

### Frontend (React)

- **Fetch:** Flags diambil dari API `/api/config/features` saat load. Jika API gagal, dipakai fallback dari env build-time: `REACT_APP_FEATURE_*`.
- **Pakai di komponen:** `useFeatureFlags()` dari `contexts/FeatureFlagsContext.js`
  - `flags` – object { searchContact, users, ... }
  - `isEnabled('searchContact')` – boolean
  - `loading` – true saat masih fetch

Contoh:

```js
import { useFeatureFlags } from '../contexts/FeatureFlagsContext';

function MyComponent() {
  const { isEnabled } = useFeatureFlags();
  return isEnabled('searchContact') ? <SearchLink /> : null;
}
```

Routing di `App.js` sudah memakai flags: halaman Users dan Search Contact hanya bisa diakses jika flag-nya `true`.

---

## Trunk (Linter & Formatter)

[Trunk](https://trunk.io) dipakai untuk lint dan format kode di satu perintah.

### Setup (sekali)

```bash
curl https://get.trunk.io -fsSL | bash
trunk init   # generate/update .trunk/trunk.yaml
```

### Konfigurasi

- **File:** `.trunk/trunk.yaml` di root repo
- **Tools:** ESLint dan Prettier sudah dicantumkan; bisa tambah lewat `trunk check enable <tool>`

### Perintah

| Perintah | Kegunaan |
|----------|----------|
| `trunk check` | Jalankan semua linter & formatter (file yang berubah) |
| `trunk fmt` | Format file yang berubah |
| `trunk check list` | Daftar tool yang terpasang |

Untuk proyek dengan `frontend/` dan `backend/`, pastikan ESLint/Prettier terpasang di masing-masing folder (frontend sudah pakai react-scripts yang include ESLint). Trunk akan memakai konfigurasi yang ada (mis. `.eslintrc`, `prettierrc`) bila terdeteksi.
