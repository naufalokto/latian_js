# 🚀 Prisma Setup Guide

## ✅ Yang Sudah Dibuat

1. **Prisma Schema** (`prisma/schema.prisma`)
   - Model `User` dengan fields: id, name, email, createdAt, updatedAt
   - Model `Post` dengan relasi ke User
   - Mapping ke tables yang sudah ada (users, posts)

2. **Prisma Client** (`config/prisma.js`)
   - Instance Prisma Client yang siap digunakan
   - Auto disconnect on graceful shutdown

3. **Routes Updated** (`routes/users.js`)
   - Semua CRUD operations menggunakan Prisma
   - Error handling untuk Prisma error codes

4. **Server Updated** (`server.js`)
   - Setup DATABASE_URL untuk Prisma
   - Test connection menggunakan Prisma

---

## 📋 Langkah-langkah Setup

### 1. Install Prisma

```bash
cd /Users/macbook/Documents/latian_js/backend
npm install prisma @prisma/client
```

### 2. Generate Prisma Client

```bash
npm run prisma:generate
```

Atau:

```bash
npx prisma generate
```

### 3. (Optional) Sync Database Schema

Jika database sudah ada (seperti sekarang), Prisma akan langsung connect.
Jika perlu sync schema:

```bash
npx prisma db pull
```

### 4. Test Connection

Jalankan backend:

```bash
DB_HOST=localhost DB_PORT=5433 DB_USER=latian_user DB_PASSWORD=latian_password DB_NAME=latian_db PORT=3001 npm run dev
```

Anda akan melihat:
- `✅ Connected to PostgreSQL database via Prisma`
- `✅ Database connection test successful`

---

## 🎯 Prisma Commands

```bash
# Generate Prisma Client (setelah edit schema)
npm run prisma:generate

# Open Prisma Studio (GUI untuk database)
npm run prisma:studio

# Create migration (jika perlu)
npm run prisma:migrate
```

---

## 📝 Perbedaan dengan Raw SQL

### Sebelum (Raw SQL):
```javascript
const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
const user = result.rows[0];
```

### Sekarang (Prisma):
```javascript
const user = await prisma.user.findUnique({
  where: { id: parseInt(id) }
});
```

### Keuntungan Prisma:
- ✅ Type-safe (dengan TypeScript)
- ✅ Auto-complete di IDE
- ✅ Built-in validations
- ✅ Relations handling mudah
- ✅ Migrations management
- ✅ Prisma Studio (GUI)

---

## 🔍 Error Codes Prisma

- `P2002`: Unique constraint violation (email sudah ada)
- `P2025`: Record not found (user tidak ditemukan)
- `P2003`: Foreign key constraint violation

Semua sudah di-handle di `routes/users.js`!

---

## 🚀 Next Steps

1. Install Prisma: `npm install prisma @prisma/client`
2. Generate Client: `npm run prisma:generate`
3. Test: Jalankan backend dan cek connection
4. (Optional) Buka Prisma Studio: `npm run prisma:studio`

---

## 📚 Resources

- [Prisma Docs](https://www.prisma.io/docs)
- [Prisma Client API](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)
