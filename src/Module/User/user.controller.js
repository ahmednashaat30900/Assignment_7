const {
  createUser,
  upsertUser,
  getUserByEmail,
  getUserById,
} = require("./user.services");

// POST /users/signup
const signup = async (req, res) => {
  try {
    const result = await createUser(req.body);
    return res.status(result.status).json(result.data);
  } catch (error) {
    // Handle Sequelize validation errors
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message });
  }
};

// PUT /users/:id
const upsert = async (req, res) => {
  try {
    const result = await upsertUser(req.params.id, req.body);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET /users/by-email?email=...
const getByEmail = async (req, res) => {
  try {
    const result = await getUserByEmail(req.query.email);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET /user/:id
const getById = async (req, res) => {
  try {
    const result = await getUserById(req.params.id);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { signup, upsert, getByEmail, getById };
