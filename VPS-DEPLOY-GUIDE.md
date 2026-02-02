# 🚀 Guide Deploy ke VPS dengan Jenkins

## 📋 Prerequisites

1. **VPS sudah setup:**
   - Ubuntu/Debian (recommended)
   - Docker & Docker Compose installed
   - SSH access configured

2. **Jenkins sudah setup:**
   - Jenkins server running
   - SSH plugin installed
   - Credentials configured

---

## 🔧 Setup VPS

### **1. Install Docker di VPS:**

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo apt install docker-compose -y

# Add user to docker group
sudo usermod -aG docker $USER

# Logout dan login lagi
```

### **2. Setup Project Directory:**

```bash
# Create project directory
mkdir -p ~/latian_js
cd ~/latian_js

# Create .env file
nano .env
```

**Isi .env:**
```bash
# Database
DB_USER=latian_user
DB_PASSWORD=your_secure_password_here
DB_NAME=latian_db
DB_PORT_EXTERNAL=5433

# Backend
BACKEND_PORT=3001

# Frontend
FRONTEND_PORT=80
REACT_APP_API_URL=http://your-vps-ip:3001
```

### **3. Setup Firewall:**

```bash
# Install UFW
sudo apt install ufw -y

# Allow ports
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp    # HTTPS
sudo ufw allow 3001/tcp  # Backend (optional, bisa di-restrict)

# Enable firewall
sudo ufw enable
```

---

## 🔐 Setup Jenkins Credentials

### **1. SSH Key untuk VPS:**

```bash
# Generate SSH key di Jenkins server (atau gunakan existing)
ssh-keygen -t rsa -b 4096 -C "jenkins@yourcompany.com"

# Copy public key ke VPS
ssh-copy-id user@your-vps-ip
```

### **2. Add Credentials di Jenkins:**

1. **Jenkins** → **Manage Jenkins** → **Manage Credentials**
2. **Add Credentials:**
   - **Kind**: SSH Username with private key
   - **ID**: `vps-ssh-key`
   - **Username**: `your-vps-user`
   - **Private Key**: Paste private key atau select file

3. **Add VPS Host:**
   - **Kind**: Secret text
   - **ID**: `vps-host`
   - **Secret**: `your-vps-ip` atau `your-vps-domain.com`

4. **Add VPS User:**
   - **Kind**: Secret text
   - **ID**: `vps-user`
   - **Secret**: `your-vps-username`

---

## 📝 Setup Jenkinsfile

### **Opsi 1: Deploy via SSH (Recommended)**

Gunakan `Jenkinsfile.vps` yang sudah dibuat:
- Copy `Jenkinsfile.vps` → `Jenkinsfile`
- Atau rename di Jenkins job configuration

### **Opsi 2: Deploy via Git (Alternative)**

Jika VPS punya Git access:
1. Clone repository di VPS
2. Jenkins trigger script di VPS via SSH
3. Script pull latest code dan restart containers

---

## 🚀 Deploy Process

### **Manual Deploy (Testing):**

```bash
# Di VPS
cd ~/latian_js

# Pull latest code
git pull origin main

# Build and start
docker-compose -f docker-compose.prod.yml up -d --build
```

### **Automatic Deploy (via Jenkins):**

1. Push code ke repository
2. Jenkins build triggered
3. Jenkins build Docker images
4. Jenkins copy images ke VPS
5. Jenkins deploy di VPS
6. Health check

---

## 🗄️ Database Setup

### **Database di VPS (Sudah Include):**

✅ **Sudah setup di docker-compose.prod.yml:**
- PostgreSQL container
- Auto-initialize dari init.sql
- Data persistent di Docker volume
- Tidak perlu setup manual

### **Database Connection:**

Backend akan connect ke database via:
- `DB_HOST=postgres` (Docker internal network)
- Data tersimpan di volume: `postgres_data_prod`

### **Backup Database:**

```bash
# Manual backup
docker exec latian_postgres_prod pg_dump -U latian_user latian_db > backup-$(date +%Y%m%d).sql

# Restore
docker exec -i latian_postgres_prod psql -U latian_user latian_db < backup.sql
```

### **Auto Backup (Cron Job):**

```bash
# Edit crontab
crontab -e

# Add daily backup at 2 AM
0 2 * * * docker exec latian_postgres_prod pg_dump -U latian_user latian_db > /home/user/backups/latian_db_$(date +\%Y\%m\%d).sql
```

---

## 🔍 Monitoring & Maintenance

### **Check Status:**

```bash
# Check containers
docker ps

# Check logs
docker logs latian_backend_prod
docker logs latian_frontend_prod
docker logs latian_postgres_prod

# Check database
docker exec -it latian_postgres_prod psql -U latian_user -d latian_db
```

### **Update Application:**

```bash
# Via Jenkins (automatic)
# Atau manual:
cd ~/latian_js
git pull
docker-compose -f docker-compose.prod.yml up -d --build
```

### **Restart Services:**

```bash
docker-compose -f docker-compose.prod.yml restart
```

---

## 🔐 Security Best Practices

### **1. Strong Passwords:**
```bash
# Generate secure password
openssl rand -base64 32
```

### **2. Firewall:**
- Hanya expose port yang perlu
- Restrict backend port (3001) jika tidak perlu public

### **3. SSL/HTTPS:**
- Setup Nginx reverse proxy
- Install Let's Encrypt SSL
- Redirect HTTP → HTTPS

### **4. Database Security:**
- Jangan expose database port ke public
- Use strong password
- Regular backups

---

## 📊 Architecture

```
Internet
    ↓
VPS (your-vps-ip)
    ↓
┌─────────────────────────────────┐
│  Docker Network                 │
│  ┌──────────┐  ┌──────────┐     │
│  │ Frontend │  │ Backend  │     │
│  │ :80      │  │ :3001    │     │
│  └──────────┘  └──────────┘     │
│                    ↓             │
│              ┌──────────┐        │
│              │PostgreSQL│        │
│              │ :5432    │        │
│              └──────────┘        │
└─────────────────────────────────┘
```

---

## ✅ Checklist

- [ ] VPS setup dengan Docker
- [ ] SSH key configured
- [ ] Jenkins credentials setup
- [ ] .env file created di VPS
- [ ] Firewall configured
- [ ] Jenkinsfile configured
- [ ] First deploy successful
- [ ] Health check passed
- [ ] Backup strategy setup

---

## 🆘 Troubleshooting

### **Error: Permission denied**
```bash
sudo usermod -aG docker $USER
# Logout dan login lagi
```

### **Error: Port already in use**
```bash
# Check what's using the port
sudo lsof -i :3001
# Kill process atau change port
```

### **Error: Database connection failed**
```bash
# Check database container
docker ps | grep postgres
# Check logs
docker logs latian_postgres_prod
```

### **Error: Jenkins SSH connection failed**
```bash
# Test SSH connection
ssh -i /path/to/key user@vps-ip
# Check SSH key permissions
chmod 600 /path/to/key
```

---

## 📚 Next Steps

1. Setup domain name (optional)
2. Setup SSL/HTTPS
3. Setup monitoring (optional)
4. Setup auto-backup
5. Setup CI/CD pipeline

Happy Deploying! 🚀
