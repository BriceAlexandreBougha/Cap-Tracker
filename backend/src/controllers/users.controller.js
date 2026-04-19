const userService = require("../services/users.service");

/*
 * GET /users
 * Retrieve all users
 */
exports.getAll = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

/*
 * GET /users/:id
 * Retrieve one user by ID
 */
exports.getUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await userService.getUserById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

/*
 * POST /users
 * Create a new user
 */
exports.create = async (req, res, next) => {
  try {
    const userData = req.body;

    const newUser = await userService.createUser(userData);

    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
};

/*
 * PUT /users/:id
 * Update a user
 */
exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const updatedUser = await userService.updateUser(id, data);

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

/*
 * DELETE /users/:id
 * Delete a user
 */
exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleted = await userService.deleteUser(id);

    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
};