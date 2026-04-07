export const userProtected = (req, res, next) => {
  const user = req.user;

  if (user._id.toString() !== req.params.userId && user.role !== "admin") {
    return res
      .status(403)
      .json({ success: "failed", message: "Unauthorized access" });
  }
  next();
};
