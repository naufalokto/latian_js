# 📝 Daftar Command untuk Development

Dokumen ini berisi semua command yang berguna untuk development project ini.

## 🐳 Docker Commands

### Start & Stop Services

```bash
# Start semua services (PostgreSQL, Backend, Frontend)
docker-compose up

# Start di background (detached mode)
docker-compose up -d

# Stop semua services
docker-compose down

# Stop dan hapus volumes (reset database)
docker-compose down -v

# Restart semua services
docker-compose restart

# Restart service tertentu
docker-compose restart frontend
docker-compose restart backend
docker-compose restart postgres
```

### Build & Rebuild

```bash
# Build images (pertama kali atau setelah perubahan Dockerfile)
docker-compose build

# Rebuild dan start
docker-compose up --build

# Rebuild service tertentu
docker-compose build frontend
docker-compose build backend
```

### Logs & Monitoring

```bash
# Lihat logs semua services
docker-compose logs

# Lihat logs real-time (follow)
docker-compose logs -f

# Lihat logs service tertentu
docker-compose logs frontend
docker-compose logs backend
docker-compose logs postgres

# Lihat logs 50 baris terakhir
docker-compose logs --tail 50 frontend

# Lihat logs dengan filter
docker-compose logs frontend | grep error
```

### Status & Info

```bash
# Cek status semua containers
docker-compose ps

# Cek status detail
docker-compose ps -a

# Masuk ke dalam container (shell)
docker-compose exec frontend sh
docker-compose exec backend sh
docker-compose exec postgres psql -U latian_user -d latian_db

# Execute command di dalam container
docker-compose exec backend npm install
docker-compose exec frontend npm install
```

---

## 📦 Backend Commands (Tanpa Docker)

Jika ingin run backend secara manual tanpa Docker:

```bash
# Masuk ke folder backend
cd backend

# Install dependencies (pertama kali)
npm install

# Copy environment file
cp .env.example .env

# Edit .env sesuai kebutuhan
nano .env  # atau gunakan editor lain

# Start development server (dengan nodemon - auto restart)
npm run dev

# Start production server
npm start

# Install package baru
npm install nama-package

# Install dev dependency
npm install --save-dev nama-package
```

---

## ⚛️ Frontend Commands (Tanpa Docker)

Jika ingin run frontend secara manual tanpa Docker:

```bash
# Masuk ke folder frontend
cd frontend

# Install dependencies (pertama kali)
npm install

# Start development server (dengan hot reload)
npm start

# Build untuk production
npm run build

# Run tests
npm test

# Install package baru
npm install nama-package

# Install dev dependency
npm install --save-dev nama-package
```

---

## 🗄️ Database Commands

### PostgreSQL dengan Docker

```bash
# Masuk ke PostgreSQL container
docker-compose exec postgres psql -U latian_user -d latian_db

# Atau langsung execute SQL
docker-compose exec postgres psql -U latian_user -d latian_db -c "SELECT * FROM users;"

# Backup database
docker-compose exec postgres pg_dump -U latian_user latian_db > backup.sql

# Restore database
docker-compose exec -T postgres psql -U latian_user latian_db < backup.sql
```

### PostgreSQL dengan psql (jika install lokal)

```bash
# Connect ke database
psql -h localhost -p 5433 -U latian_user -d latian_db

# Setelah masuk psql, bisa jalankan SQL:
SELECT * FROM users;
\dt  # List semua tables
\q   # Keluar dari psql
```

---

## 🔧 Development Workflow

### Workflow Normal (Dengan Docker)

```bash
# 1. Start semua services
docker-compose up -d

# 2. Cek status
docker-compose ps

# 3. Lihat logs jika perlu
docker-compose logs -f frontend

# 4. Edit file di editor (hot reload otomatis!)

# 5. Stop ketika selesai
docker-compose down
```

### Workflow Manual (Tanpa Docker)

```bash
# Terminal 1 - Start PostgreSQL
docker run -d \
  --name latian_postgres \
  -e POSTGRES_USER=latian_user \
  -e POSTGRES_PASSWORD=latian_password \
  -e POSTGRES_DB=latian_db \
  -p 5433:5432 \
  postgres:15-alpine

# Terminal 2 - Start Backend
cd backend
npm install  # hanya pertama kali
npm run dev

# Terminal 3 - Start Frontend
cd frontend
npm install  # hanya pertama kali
npm start
```

---

## 🧹 Cleanup Commands

```bash
# Stop dan hapus containers
docker-compose down

# Stop, hapus containers, dan volumes
docker-compose down -v

# Hapus images yang tidak digunakan
docker image prune

# Hapus semua yang tidak digunakan (containers, images, volumes)
docker system prune -a

# Hapus node_modules dan reinstall (jika ada masalah)
cd backend && rm -rf node_modules && npm install
cd ../frontend && rm -rf node_modules && npm install
```

---

## 🐛 Troubleshooting Commands

```bash
# Cek port yang digunakan
lsof -i :3000  # Frontend
lsof -i :3001  # Backend
lsof -i :5433  # PostgreSQL

# Cek apakah Docker running
docker ps

# Cek Docker logs untuk error
docker-compose logs --tail 100

# Restart Docker Desktop (Mac/Windows)
# Buka Docker Desktop app dan klik restart

# Cek disk space Docker
docker system df

# Rebuild dari awal jika ada masalah
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

---

## 📚 Git Commands (Opsional)

```bash
# Initialize git (jika belum)
git init

# Add semua file
git add .

# Commit perubahan
git commit -m "Pesan commit"

# Cek status
git status

# Cek log
git log

# Buat branch baru
git checkout -b nama-branch

# Switch branch
git checkout main
```

---

## 💡 Tips Penting

1. **Hot Reload Aktif**: Setelah `docker-compose up` atau `npm start`, tidak perlu restart lagi saat edit file. Perubahan akan otomatis ter-refresh.

2. **Port yang Digunakan**:
   - Frontend: `http://localhost:3000`
   - Backend: `http://localhost:3001`
   - PostgreSQL: `localhost:5433`

3. **File yang Sering Diedit**:
   - Frontend: `frontend/src/pages/LandingPage.js`
   - Backend: `backend/routes/users.js`
   - Styling: `frontend/src/pages/LandingPage.css`

4. **Jika Ada Error**:
   - Cek logs: `docker-compose logs -f`
   - Cek browser console (F12)
   - Restart service: `docker-compose restart frontend`

5. **Perubahan Dockerfile atau package.json**:
   - Perlu rebuild: `docker-compose build`
   - Lalu restart: `docker-compose up`

---

## 🎯 Quick Reference

```bash
# Start project
docker-compose up -d

# Stop project
docker-compose down

# Lihat logs
docker-compose logs -f

# Restart service
docker-compose restart frontend

# Cek status
docker-compose ps
```

Happy Coding! 🚀
