const express = require('express');
const router = express.Router();
const prisma = require('../config/prisma');

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        id: 'asc',
      },
      include: {
        posts: true, // Include posts relation (optional)
      },
    });
    
    res.json({ success: true, data: users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET user by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = parseInt(id);
    
    if (isNaN(userId)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid user ID' 
      });
    }
    
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        posts: true, // Include posts relation
      },
    });
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST create new user
router.post('/', async (req, res) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name and email are required' 
      });
    }
    
    const user = await prisma.user.create({
      data: {
        name,
        email,
      },
    });
    
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    console.error('Error creating user:', error);
    
    // Handle duplicate email error (Prisma unique constraint)
    if (error.code === 'P2002') {
      return res.status(409).json({ 
        success: false, 
        error: 'Email already exists' 
      });
    }
    
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT update user
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;
    const userId = parseInt(id);
    
    if (isNaN(userId)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid user ID' 
      });
    }
    
    if (!name || !email) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name and email are required' 
      });
    }
    
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        email,
      },
    });
    
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Error updating user:', error);
    
    // Handle user not found
    if (error.code === 'P2025') {
      return res.status(404).json({ 
        success: false, 
        error: 'User not found' 
      });
    }
    
    // Handle duplicate email error
    if (error.code === 'P2002') {
      return res.status(409).json({ 
        success: false, 
        error: 'Email already exists' 
      });
    }
    
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = parseInt(id);
    
    if (isNaN(userId)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid user ID' 
      });
    }
    
    const user = await prisma.user.delete({
      where: { id: userId },
    });
    
    res.json({ success: true, message: 'User deleted successfully', data: user });
  } catch (error) {
    console.error('Error deleting user:', error);
    
    // Handle user not found
    if (error.code === 'P2025') {
      return res.status(404).json({ 
        success: false, 
        error: 'User not found' 
      });
    }
    
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
