const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Setup DATABASE_URL for Prisma
const getDatabaseUrl = require('./utils/databaseUrl');
process.env.DATABASE_URL = getDatabaseUrl();

const prisma = require('./config/prisma');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Prisma database connection
async function testDatabaseConnection() {
  try {
    await prisma.$connect();
    console.log('✅ Connected to PostgreSQL database via Prisma');
    
    // Test query
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Database connection test successful');
  } catch (error) {
    console.error('❌ Database connection error:', error);
  }
}

// Test connection on startup
testDatabaseConnection();

// Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Backend API is running',
    timestamp: new Date().toISOString()
  });
});

// Import routes
const usersRouter = require('./routes/users');
const configRouter = require('./routes/config');
app.use('/api/users', usersRouter);
app.use('/api/config', configRouter);

// Start server - listen on all network interfaces (0.0.0.0)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
  
  // Get network IP for remote access
  const os = require('os');
  const networkInterfaces = os.networkInterfaces();
  const addresses = [];
  
  for (const interfaceName in networkInterfaces) {
    const interfaces = networkInterfaces[interfaceName];
    for (const iface of interfaces) {
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push(`http://${iface.address}:${PORT}/api/health`);
      }
    }
  }
  
  if (addresses.length > 0) {
    console.log(`🌐 Network access:`);
    addresses.forEach(addr => console.log(`   ${addr}`));
  }
});
