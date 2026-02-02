# 🗄️ Setup Database di VPS

## 📊 Opsi Database untuk VPS

### **Opsi 1: Database di VPS yang Sama (Recommended untuk Start)**

✅ **Keuntungan:**
- Gratis (sudah termasuk di VPS)
- Mudah setup
- Performa bagus untuk aplikasi kecil-medium
- Full control

❌ **Kekurangan:**
- Database dan aplikasi di server yang sama
- Jika VPS down, semua down
- Perlu backup manual

**Setup:**
- PostgreSQL di Docker (sudah ada di docker-compose.prod.yml)
- Data tersimpan di Docker volume
- Auto-backup bisa di-setup

---

### **Opsi 2: Managed Database Service (Recommended untuk Production)**

✅ **Keuntungan:**
- Auto-backup
- High availability
- Scaling mudah
- Security lebih baik
- Monitoring built-in

❌ **Kekurangan:**
- Perlu bayar extra ($10-50/bulan)
- Perlu setup connection

**Contoh Services:**
- **AWS RDS**: $15-50/bulan
- **DigitalOcean Managed Database**: $15/bulan
- **Google Cloud SQL**: $10-30/bulan
- **Supabase**: Free tier tersedia
- **PlanetScale**: Free tier tersedia

---

## 🎯 Rekomendasi untuk Anda

### **Untuk Start (Budget Terbatas):**
**Pakai Opsi 1** - Database di VPS yang sama
- Sudah setup di docker-compose.prod.yml
- Tidak perlu bayar extra
- Cukup untuk aplikasi kecil-medium

### **Untuk Production (Aplikasi Penting):**
**Pakai Opsi 2** - Managed Database
- Lebih aman dan reliable
- Auto-backup
- Scaling mudah

---

## 🚀 Setup Database di VPS (Opsi 1)

### **Yang Sudah Ada:**
✅ `docker-compose.prod.yml` sudah include PostgreSQL
✅ Database akan otomatis setup saat deploy
✅ Data tersimpan di Docker volume (persistent)

### **Yang Perlu Dilakukan:**

1. **Setup Environment Variables di VPS:**
```bash
# Buat file .env di VPS
DB_USER=latian_user
DB_PASSWORD=your_secure_password_here
DB_NAME=latian_db
DB_PORT_EXTERNAL=5433
```

2. **Database akan otomatis:**
- Create tables dari `init.sql`
- Setup dengan user & password
- Data tersimpan di volume `postgres_data_prod`

3. **Backup Database (Optional tapi Recommended):**
```bash
# Backup manual
docker exec latian_postgres_prod pg_dump -U latian_user latian_db > backup.sql

# Restore
docker exec -i latian_postgres_prod psql -U latian_user latian_db < backup.sql
```

---

## 🔐 Security Best Practices

### **1. Strong Password:**
```bash
# Generate secure password
openssl rand -base64 32
```

### **2. Firewall (UFW):**
```bash
# Hanya allow port yang perlu
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw allow 3001/tcp  # Backend (atau hanya dari internal)
sudo ufw enable
```

### **3. Database Port:**
- Jangan expose port 5433 ke public
- Hanya accessible dari internal network (Docker network)
- Backend connect via `DB_HOST=postgres` (internal)

---

## 📦 Database di docker-compose.prod.yml

Sudah dikonfigurasi:
```yaml
postgres:
  image: postgres:15-alpine
  environment:
    POSTGRES_USER: ${DB_USER}
    POSTGRES_PASSWORD: ${DB_PASSWORD}
    POSTGRES_DB: ${DB_NAME}
  volumes:
    - postgres_data_prod:/var/lib/postgresql/data  # Persistent storage
    - ./backend/database/init.sql:/docker-entrypoint-initdb.d/init.sql
  ports:
    - "${DB_PORT_EXTERNAL:-5433}:5432"  # Hanya untuk admin access
```

**Data akan tersimpan di:**
- Docker volume: `postgres_data_prod`
- Persistent meskipun container restart
- Lokasi: `/var/lib/docker/volumes/postgres_data_prod`

---

## 🔄 Migrasi ke Managed Database (Nanti)

Jika nanti perlu upgrade ke managed database:

1. **Setup Managed Database** (AWS RDS, DigitalOcean, dll)
2. **Update Connection String:**
```bash
# Di .env
DB_HOST=your-managed-db-host.com
DB_PORT=5432
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=latian_db
```

3. **Migrate Data:**
```bash
# Export dari VPS
docker exec latian_postgres_prod pg_dump -U latian_user latian_db > backup.sql

# Import ke Managed DB
psql -h your-managed-db-host.com -U your_user -d latian_db < backup.sql
```

4. **Update docker-compose.prod.yml:**
- Remove postgres service
- Update backend DB_HOST ke managed database

---

## 📊 Monitoring Database

### **Check Database Status:**
```bash
# Check container
docker ps | grep postgres

# Check logs
docker logs latian_postgres_prod

# Check database size
docker exec latian_postgres_prod psql -U latian_user -d latian_db -c "SELECT pg_size_pretty(pg_database_size('latian_db'));"
```

### **Connect ke Database:**
```bash
# Via Docker
docker exec -it latian_postgres_prod psql -U latian_user -d latian_db

# Via psql (jika install di VPS)
psql -h localhost -p 5433 -U latian_user -d latian_db
```

---

## ✅ Summary

**Untuk Start:**
- ✅ Pakai database di VPS yang sama (sudah setup)
- ✅ Tidak perlu bayar extra
- ✅ Cukup untuk development/staging

**Untuk Production:**
- 💡 Pertimbangkan managed database
- 💡 Auto-backup & high availability
- 💡 Lebih aman dan scalable

**Yang Sudah Siap:**
- ✅ docker-compose.prod.yml sudah include PostgreSQL
- ✅ Auto-setup saat deploy
- ✅ Data persistent di Docker volume
- ✅ Siap digunakan!
