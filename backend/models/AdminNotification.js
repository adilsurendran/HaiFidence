import mongoose from "mongoose";

const AdminNotificationSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true // ✅ createdAt & updatedAt
  }
);

export default mongoose.model("AdminNotification", AdminNotificationSchema);
