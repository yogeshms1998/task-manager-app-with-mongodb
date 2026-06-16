function validateTask(req, res, next) {
  const { title, status } = req.body;

  if (!title) {
    return res.status(400).json({ success: false, error: "Title is required" });
  }

  const validStatuses = ["pending", "in-progress", "completed"];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ success: false, error: "Invalid status" });
  }

  next(); // move to next middleware or controller
}

module.exports = validateTask;
