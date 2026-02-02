# 🚀 Setup Jenkins untuk Publish Project

## 📋 Prerequisites

1. **Jenkins sudah terinstall** (local atau server)
2. **Docker sudah terinstall** di Jenkins server
3. **Git repository** (GitHub, GitLab, Bitbucket, dll)
4. **Node.js** (untuk build, biasanya sudah ada di Jenkins)

---

## 🔧 Setup Jenkins

### **1. Install Required Jenkins Plugins**

Buka Jenkins → Manage Jenkins → Manage Plugins → Available

Install plugins berikut:
- ✅ **Pipeline** (biasanya sudah ada)
- ✅ **Docker Pipeline**
- ✅ **Git** (untuk checkout code)
- ✅ **NodeJS Plugin** (optional, untuk Node.js)

---

### **2. Setup Jenkins Credentials (Jika perlu)**

Jika repository private:
- Jenkins → Manage Jenkins → Manage Credentials
- Add credentials untuk Git (SSH key atau username/password)

---

### **3. Create New Jenkins Job**

1. **New Item** → Pilih **Pipeline**
2. **Pipeline name**: `latian-js-pipeline`
3. **Pipeline Definition**: 
   - Pilih **Pipeline script from SCM**
   - **SCM**: Git
   - **Repository URL**: URL repository Anda
   - **Credentials**: Pilih credentials jika repo private
   - **Branch**: `*/main` atau `*/master`
   - **Script Path**: `Jenkinsfile`

---

### **4. Configure Environment Variables (Optional)**

Jika perlu environment variables khusus:
- Jenkins → Manage Jenkins → Configure System
- **Global properties** → **Environment variables**
- Tambahkan:
  - `DOCKER_REGISTRY` (jika pakai registry)
  - `DB_PASSWORD` (untuk production)
  - `REACT_APP_API_URL` (untuk frontend)

---

## 🎯 Jenkinsfile Stages

Pipeline ini akan menjalankan:

1. **Checkout** - Pull code dari repository
2. **Install Dependencies** - npm install untuk backend & frontend
3. **Lint & Test** - Run tests (jika ada)
4. **Build** - Build backend & frontend
5. **Build Docker Images** - Build production Docker images
6. **Push to Registry** (optional) - Push images ke Docker registry
7. **Deploy** - Deploy ke production menggunakan docker-compose

---

## 🚀 Cara Menjalankan

### **Manual Trigger:**
1. Buka Jenkins dashboard
2. Pilih job `latian-js-pipeline`
3. Klik **Build Now**

### **Automatic Trigger (Recommended):**
Setup webhook di Git repository:
- Setiap push ke branch `main` → trigger Jenkins build
- Setup di repository settings → Webhooks

---

## 📝 Environment Variables untuk Production

Buat file `.env` di server production atau set di Jenkins:

```bash
# Database
DB_USER=latian_user
DB_PASSWORD=your_secure_password
DB_NAME=latian_db
DB_PORT_EXTERNAL=5433

# Backend
BACKEND_PORT=3001

# Frontend
FRONTEND_PORT=3000
REACT_APP_API_URL=http://your-domain.com:3001
```

---

## 🔍 Troubleshooting

### **Error: Docker not found**
```bash
# Pastikan Docker installed di Jenkins server
docker --version

# Pastikan Jenkins user punya permission
sudo usermod -aG docker jenkins
```

### **Error: npm not found**
```bash
# Install Node.js plugin di Jenkins
# Atau install Node.js secara manual di server
```

### **Error: Permission denied**
```bash
# Pastikan Jenkins punya permission untuk:
# - Docker commands
# - File system access
# - Network access
```

### **Error: Port already in use**
```bash
# Stop containers lama
docker-compose -f docker-compose.prod.yml down

# Atau ubah port di docker-compose.prod.yml
```

---

## 📊 Monitoring

### **View Build Logs:**
- Jenkins → Job → Build number → Console Output

### **View Docker Containers:**
```bash
docker ps
docker logs latian_backend_prod
docker logs latian_frontend_prod
```

### **Health Check:**
```bash
curl http://localhost:3001/api/health
curl http://localhost:3000
```

---

## 🎯 Best Practices

1. ✅ **Use Environment Variables** - Jangan hardcode credentials
2. ✅ **Tag Docker Images** - Gunakan build number sebagai tag
3. ✅ **Health Checks** - Pastikan aplikasi running setelah deploy
4. ✅ **Rollback Strategy** - Siapkan cara rollback jika deploy gagal
5. ✅ **Notifications** - Setup email/Slack notifications

---

## 🔄 Typical Workflow

```
Developer push code
    ↓
Git webhook trigger
    ↓
Jenkins build starts
    ↓
Install dependencies
    ↓
Run tests
    ↓
Build Docker images
    ↓
Deploy to production
    ↓
Health check
    ↓
Notify team (success/failure)
```

---

## 📚 Next Steps

1. Setup Jenkins server (jika belum ada)
2. Configure Git repository webhook
3. Test pipeline dengan manual build
4. Setup production environment variables
5. Deploy pertama kali
6. Monitor dan optimize

---

## 💡 Tips

- **Development**: Gunakan `docker-compose.yml` (development mode)
- **Production**: Gunakan `docker-compose.prod.yml` (production mode)
- **Staging**: Buat `docker-compose.staging.yml` untuk testing

Happy Deploying! 🚀
