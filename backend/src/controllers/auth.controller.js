const authService = require("../services/auth.service");

exports.getAll = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await authService.getAll(email, password);

        res.json(result);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};

exports.refresh = async (req, res) => {
    try {
        const result = await authService.refresh(req, res);

        res.json(result);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};

exports.getRefreshToken = async (req, res) => {
    try {
        const result = await authService.getRefreshToken(req, res);

        res.json(result);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};