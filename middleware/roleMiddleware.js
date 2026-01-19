exports.isEmployee = (req, res, next) => {
  if (req.user.role !== "EMPLOYEE")
    return res.status(403).json({ error: "Access denied" });
  next();
};

exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN")
    return res.status(403).json({ error: "Access denied" });
  next();
};
