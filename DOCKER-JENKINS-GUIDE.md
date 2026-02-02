# 🐳 Docker vs Jenkins - Panduan Lengkap

Dokumen ini menjelaskan perbedaan Docker dan Jenkins, serta bagaimana keduanya digunakan di kantor untuk development dan production.

---

## 📋 Daftar Isi

1. [Docker - Untuk Development/Testing](#docker-untuk-developmenttesting)
2. [Jenkins - Untuk Production/Deployment](#jenkins-untuk-productiondeployment)
3. [Perbandingan](#perbandingan)
4. [Workflow Lengkap](#workflow-lengkap)
5. [Kesimpulan](#kesimpulan)

---

## 🐳 Docker - Untuk Development/Testing

### Fungsi Utama
**Containerization** - Membuat environment yang konsisten dan terisolasi

### Apa yang Dilakukan Docker:
1. ✅ Membungkus aplikasi dalam container
2. ✅ Menyediakan environment yang sama di semua mesin
3. ✅ Memudahkan testing lokal
4. ✅ Menyederhanakan dependency management

### Kapan Digunakan:
- ✅ Development lokal
- ✅ Testing sebelum deploy
- ✅ Staging environment
- ✅ Development team setup

### Contoh di Project Ini:
```bash
# Development dengan Docker
docker-compose up -d        # Jalankan semua services lokal
docker-compose logs -f      # Lihat logs
docker-compose down         # Stop semua services
```

### Keuntungan Docker:
- 🎯 Konsistensi: Environment sama di semua developer
- 🎯 Isolasi: Tidak mengganggu sistem lokal
- 🎯 Mudah: Setup cepat dengan satu command
- 🎯 Testing: Bisa test sebelum push ke Git

---

## 🔧 Jenkins - Untuk Production/Deployment

### Fungsi Utama
**CI/CD Automation** - Otomatisasi build, test, dan deploy

### Apa yang Dilakukan Jenkins:
1. ✅ Build aplikasi dari source code
2. ✅ Menjalankan tests otomatis
3. ✅ Deploy ke production server
4. ✅ Monitoring dan notifikasi

### Kapan Digunakan:
- ✅ Production deployment
- ✅ Automated testing
- ✅ Continuous Integration
- ✅ Release management

### Contoh Workflow Jenkins:
```
Developer push code 
  ↓
Jenkins detect perubahan
  ↓
Jenkins build aplikasi
  ↓
Jenkins run tests
  ↓
Jika tests pass → Deploy ke production
  ↓
Aplikasi live di production
```

### Keuntungan Jenkins:
- 🚀 Otomatisasi: Tidak perlu deploy manual
- 🚀 Quality Control: Tests otomatis sebelum deploy
- 🚀 Reliability: Mengurangi human error
- 🚀 Monitoring: Track semua deployment

---

## 📊 Perbandingan

| Aspek | Docker | Jenkins |
|-------|--------|---------|
| **Fungsi** | Containerization | CI/CD Automation |
| **Digunakan untuk** | Development/Testing | Production Deployment |
| **Lokasi** | Local machine | Server terpisah |
| **Tujuan** | Environment konsisten | Otomatisasi workflow |
| **Input** | Dockerfile, docker-compose.yml | Source code, Jenkinsfile |
| **Output** | Running containers | Deployed application |
| **Kapan digunakan** | Setiap hari saat development | Setiap kali deploy ke production |

---

## 🔄 Workflow Lengkap

### 1. Development Phase (Menggunakan Docker)

```bash
# Step 1: Developer setup local environment
cd /Users/macbook/Documents/latian_js
docker-compose up -d

# Step 2: Developer edit code
# Edit: backend/routes/users.js
# Edit: frontend/src/App.js
# Edit: frontend/src/pages/LandingPage.js

# Step 3: Test lokal
# Buka: http://localhost:3000
# Test semua fitur
# Hot reload aktif - perubahan langsung terlihat

# Step 4: Jika semua OK, commit
git add .
git commit -m "Add new feature"
git push origin main
```

**Yang terjadi:**
- ✅ Code di-edit di local
- ✅ Test dengan Docker (docker-compose up)
- ✅ Pastikan semua bekerja
- ✅ Commit & Push ke Git

---

### 2. Production Phase (Menggunakan Jenkins)

```
Step 1: Jenkins detect push ke Git
   ↓
Step 2: Jenkins pull latest code
   ↓
Step 3: Jenkins build Docker images
   docker build -t backend:latest ./backend
   docker build -t frontend:latest ./frontend
   ↓
Step 4: Jenkins run automated tests
   npm test
   npm run lint
   ↓
Step 5: Jika tests pass:
   - Push images ke Docker Registry
   - Deploy ke production server
   - Restart services
   ↓
Step 6: Aplikasi live di production
   http://yourapp.com (Frontend)
   http://api.yourapp.com (Backend)
```

**Yang terjadi:**
- ✅ Jenkins detect perubahan di Git
- ✅ Build aplikasi
- ✅ Run tests otomatis
- ✅ Deploy ke production jika tests pass

---

## 🏢 Struktur di Kantor

### Development Environment (Local)
```
Developer Machine
├── Docker Desktop running
├── docker-compose.yml
├── Backend (port 3001)
├── Frontend (port 3000)
└── PostgreSQL (port 5433)
```

### Production Environment (Server)
```
Production Server
├── Jenkins Server
│   ├── Monitors Git repository
│   ├── Builds applications
│   └── Deploys to production
│
├── Backend Server
│   ├── Express.js API
│   └── Port: 3001
│
├── Frontend Server/CDN
│   ├── React build files
│   └── Port: 80/443
│
└── Database Server
    ├── PostgreSQL
    └── Port: 5432
```

---

## 🔗 Bagaimana Mereka Bekerja Sama

### Development Flow:
```
Developer
  ↓ (edit code)
Docker (test lokal)
  ↓ (test berhasil)
Git (commit & push)
  ↓ (code di repository)
Jenkins (detect & build)
  ↓ (build & test)
Production (deploy)
```

### Contoh Real:
1. **Developer** edit `backend/routes/users.js` di local
2. **Docker** test lokal dengan `docker-compose up`
3. Jika OK, **Developer** commit & push ke Git
4. **Jenkins** detect perubahan, build, test, deploy
5. **Production** aplikasi update otomatis

---

## 📝 Command Reference

### Docker Commands (Development)
```bash
# Start semua services
docker-compose up -d

# Start hanya backend + database
docker-compose up postgres backend

# Lihat logs
docker-compose logs -f frontend

# Stop semua
docker-compose down

# Rebuild setelah perubahan Dockerfile
docker-compose build
docker-compose up
```

### Jenkins Commands (Production)
```bash
# Build di Jenkins (otomatis via Jenkinsfile)
# Biasanya tidak perlu manual, tapi jika perlu:

# Trigger build manual
curl -X POST http://jenkins-server/job/my-job/build

# Check build status
curl http://jenkins-server/job/my-job/lastBuild/api/json
```

---

## 🎯 Kesimpulan

### Docker = Development Tool
- ✅ Digunakan setiap hari saat development
- ✅ Untuk testing lokal
- ✅ Membuat environment konsisten
- ✅ Berjalan di local machine

### Jenkins = Production Tool
- ✅ Digunakan saat deploy ke production
- ✅ Otomatisasi CI/CD
- ✅ Quality control dengan automated tests
- ✅ Berjalan di server terpisah

### Mereka Bekerja Sama:
- 🎯 **Docker** untuk development & testing lokal
- 🎯 **Jenkins** untuk build & deploy ke production
- 🎯 **Git** sebagai penghubung antara development dan production

---

## 💡 Tips Penting

1. **Development**: Selalu test dengan Docker sebelum push
2. **Production**: Jenkins akan otomatis handle deployment
3. **Testing**: Pastikan semua tests pass sebelum deploy
4. **Monitoring**: Cek Jenkins logs untuk tracking deployment

---

## 📚 File Terkait

- `docker-compose.yml` - Konfigurasi Docker untuk development
- `Jenkinsfile.example` - Contoh Jenkins pipeline
- `COMMANDS.md` - Daftar lengkap semua commands

---

**Last Updated**: 2025-01-13
**Project**: Latihan JavaScript - Full Stack Development
