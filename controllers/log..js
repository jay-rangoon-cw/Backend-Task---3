import Log from "../models/log.js";
import User from "../models/user.js";

export const usersActivityLog = async (req, res) => {
  try {
    const users = await User.findAll({
      include: {
        model: Log,
        as: "logs",
        attributes: ["action", "createdAt","updatedAt"],
      },
      attributes:["_id","name","email","role"]
    });
    return res.status(200).json({
      success: "success",
      data: users,
      message: "Logs fetched Successfully",
    });
  } catch (error) {
    return res.status(404).json({ message: "No Logs Found" });
  }
};

export const usersActivityLogById = async (req, res) => {
  try {
    const logs = await Log.findAll({ where: { userId: req.params.userId } });
    if (logs.length === 0) {
      return res.status(404).json({
        success: "failed",
        message: "No Logs Found for this user or Invalid User ID",
      });
    }
    return res.status(200).json({
      success: "success",
      data: logs,
      message: "Logs fetched Successfully",
    });
  } catch (error) {
    return res.status(404).json({ message: "No Logs Found" });
  }
};
