// Validation middleware for user data
const validateUser = (req, res, next) => {
  const { name, email } = req.body;

  // Check if required fields are present
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      error: 'Name and email are required',
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid email format',
    });
  }

  // Validate name length
  if (name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      error: 'Name must be at least 2 characters long',
    });
  }

  next();
};

module.exports = validateUser;
