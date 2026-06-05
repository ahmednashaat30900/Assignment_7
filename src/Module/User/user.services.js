const User = require("../../Database/user.model");

// ── 1. Create a new user (build + save) ──────────────────────────────────────
const createUser = async (userData) => {
  // Check if email already exists
  const existing = await User.findOne({ where: { email: userData.email } });
  if (existing) {
    return { status: 409, data: { message: "Email already exists." } };
  }

  // Build instance then save (triggers validations + hooks)
  const user = User.build(userData);
  await user.save();

  return { status: 201, data: { message: "User added successfully." } };
};

// ── 2. Create or update user by PK (upsert) with skip validation ─────────────
const upsertUser = async (id, userData) => {
  const [user, created] = await User.upsert(
    { id, ...userData },
    { validate: false } // skip validation as required
  );
  return {
    status: 200,
    data: { message: "User created or updated successfully" },
  };
};

// ── 3. Find user by email ─────────────────────────────────────────────────────
const getUserByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });
  if (!user) return { status: 404, data: { message: "no user found" } };
  return { status: 200, data: { user } };
};

// ── 4. Find user by PK, exclude "role" ───────────────────────────────────────
const getUserById = async (id) => {
  const user = await User.findByPk(id, {
    attributes: { exclude: ["role"] },
  });
  if (!user) return { status: 404, data: { message: "no user found" } };
  return { status: 200, data: user };
};

module.exports = { createUser, upsertUser, getUserByEmail, getUserById };
