const profileService = require("../services/profile.service");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await profileService.login(email, password);

    res.json(user);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

