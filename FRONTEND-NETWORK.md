# 🌐 Frontend Network Calls - Static vs Dynamic

## 📊 Status Frontend Anda

### **STATIS (Static)**
- **LandingPage** (`pages/LandingPage.js`)
  - Tidak ada network calls
  - Semua data hardcoded
  - Pure HTML/CSS/JS rendering
  - Tidak perlu backend connection

### **DINAMIS (Dynamic)** ✅
- **UsersPage** (`pages/UsersPage.js`)
  - Melakukan network calls ke backend API
  - Data di-fetch dari database
  - Real-time CRUD operations
  - Perlu backend connection

---

## 🔄 Network Calls yang Ada

### **UsersPage melakukan 3 jenis network calls:**

1. **GET** `/api/users` - Fetch semua users
2. **POST** `/api/users` - Create user baru
3. **DELETE** `/api/users/:id` - Delete user

---

## 🏗️ Struktur Service Layer (Best Practice)

Saya sudah refactor code untuk mengikuti **enterprise best practice**:

```
frontend/src/
├── services/
│   ├── api.js          # Base API configuration & helpers
│   └── userService.js   # User-specific API calls
└── pages/
    └── UsersPage.js    # Component (menggunakan services)
```

### **Keuntungan Service Layer:**

✅ **Separation of Concerns**
- API logic terpisah dari UI logic
- Component fokus ke rendering
- Service fokus ke data fetching

✅ **Reusability**
- Service bisa dipakai di multiple components
- Tidak perlu duplicate API code

✅ **Maintainability**
- Mudah update API endpoint
- Centralized error handling
- Easy to test

✅ **Scalability**
- Mudah tambah service baru (authService, productService, dll)
- Consistent API pattern

---

## 📝 Contoh Perbandingan

### **Sebelum (Tanpa Service Layer):**
```javascript
// Di dalam component
const fetchUsers = async () => {
  const response = await fetch(`${API_URL}/api/users`);
  const result = await response.json();
  setUsers(result.data);
};
```

### **Sekarang (Dengan Service Layer):**
```javascript
// Di service/userService.js
getAllUsers: async () => {
  const response = await api.get('/api/users');
  return response.data;
}

// Di component
const fetchUsers = async () => {
  const usersData = await userService.getAllUsers();
  setUsers(usersData);
};
```

---

## 🚀 Cara Menggunakan

### **1. Import Service**
```javascript
import userService from '../services/userService';
```

### **2. Call Service Method**
```javascript
// Get all users
const users = await userService.getAllUsers();

// Create user
await userService.createUser({ name: 'John', email: 'john@example.com' });

// Delete user
await userService.deleteUser(1);
```

---

## 🔧 API Configuration

### **Environment Variable**
```bash
REACT_APP_API_URL=http://localhost:3001
```

Default: `http://localhost:3001`

### **Base API** (`services/api.js`)
- Centralized error handling
- Consistent headers
- Response parsing

---

## 📊 Network Flow

```
User Action (Click Button)
    ↓
Component (UsersPage.js)
    ↓
Service Layer (userService.js)
    ↓
API Helper (api.js)
    ↓
HTTP Request (fetch)
    ↓
Backend API (Express + Prisma)
    ↓
Database (PostgreSQL)
    ↓
Response
    ↓
Service Layer
    ↓
Component (Update State)
    ↓
UI Re-render
```

---

## 🎯 Best Practices yang Sudah Diterapkan

1. ✅ **Service Layer** - API calls terpisah dari components
2. ✅ **Error Handling** - Centralized di api.js
3. ✅ **Loading States** - Managed di component
4. ✅ **Environment Variables** - API URL configurable
5. ✅ **Type Safety** - Consistent response structure

---

## 🔮 Next Steps (Optional)

Jika ingin lebih advanced:

1. **Add Interceptors** - untuk auth tokens
2. **Add Caching** - untuk reduce API calls
3. **Add Retry Logic** - untuk handle network failures
4. **Add Request Cancellation** - untuk cleanup
5. **Add TypeScript** - untuk type safety

---

## 📚 Summary

**Frontend Anda:**
- ✅ **Dinamis** - melakukan network calls
- ✅ **Service Layer** - best practice enterprise
- ✅ **Clean Architecture** - separation of concerns
- ✅ **Scalable** - mudah tambah fitur baru

**Network Calls:**
- GET, POST, DELETE ke `/api/users`
- Real-time data dari database
- Error handling yang proper
