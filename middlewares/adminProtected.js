export const adminProtected = (req, res, next) => {
  const user = req.user;
  if (user.role !== "admin") {
    return res
      .status(403)
      .json({ success: "failed", message: "Access denied. Admins only." });
  }

  next();
};
