# Latihan JavaScript - Full Stack Development

Project latihan untuk mempersiapkan karir sebagai Software Engineer dengan stack:
- **Backend**: JavaScript (Node.js + Express.js)
- **Database**: PostgreSQL
- **Frontend**: React
- **Deployment**: Docker + Jenkins (local)

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 atau lebih baru)
- Docker & Docker Compose
- npm atau yarn

### Installation

1. **Install dependencies untuk semua project:**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

2. **Setup Environment Variables:**
```bash
# Copy example env file
cd backend
cp .env.example .env
```

3. **Jalankan dengan Docker:**
```bash
# Dari root directory
docker-compose up -d

# Atau untuk melihat logs
docker-compose up
```

4. **Jalankan secara manual (tanpa Docker):**
```bash
# Terminal 1 - Start PostgreSQL (jika belum running)
docker run -d \
  --name latian_postgres \
  -e POSTGRES_USER=latian_user \
  -e POSTGRES_PASSWORD=latian_password \
  -e POSTGRES_DB=latian_db \
  -p 5432:5432 \
  postgres:15-alpine

# Terminal 2 - Start Backend
cd backend
npm run dev

# Terminal 3 - Start Frontend
cd frontend
npm start
```

## 📁 Project Structure

```
latian_js/
├── backend/
│   ├── config/          # Konfigurasi database, dll
│   ├── controllers/     # Business logic
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── database/        # SQL scripts
│   ├── server.js        # Entry point
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 🎯 Latihan yang Tersedia

### Backend Exercises
1. **CRUD Operations** - Create, Read, Update, Delete
2. **Database Queries** - JOIN, Aggregation, Transactions
3. **API Design** - RESTful endpoints
4. **Middleware** - Authentication, Validation, Error Handling
5. **Testing** - Unit tests, Integration tests

### Frontend Exercises
1. **React Components** - Functional components, Hooks
2. **State Management** - useState, useEffect, Context API
3. **API Integration** - Fetch, Axios
4. **Form Handling** - Controlled components, Validation
5. **Routing** - React Router

## 📚 API Endpoints

- `GET /api/health` - Health check
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🐳 Docker Commands

```bash
# Build containers
docker-compose build

# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild after changes
docker-compose up -d --build
```

## 📝 Notes

- Database akan otomatis diinisialisasi dengan sample data saat pertama kali dijalankan
- Backend API berjalan di `http://localhost:3001`
- Frontend berjalan di `http://localhost:3000`
- PostgreSQL berjalan di `localhost:5432`

## 🔧 Troubleshooting

1. **Port sudah digunakan**: Ubah port di `docker-compose.yml` atau `.env`
2. **Database connection error**: Pastikan PostgreSQL container sudah running
3. **Module not found**: Jalankan `npm install` di folder yang sesuai

## 📖 Learning Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/)
- [React Documentation](https://react.dev/)

Happy Coding! 🎉
