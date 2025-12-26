import mongoose from "mongoose";

const CampaignSchema = new mongoose.Schema(
  {
    ngoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ngo",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    date: {
      type: String, // YYYY-MM-DD (from input[type="date"])
      required: true
    },

    time: {
      type: String, // HH:mm (from input[type="time"])
      required: true
    },

    description: {
      type: String,
      required: true
    },
    // ✅ NEW: Campaign visibility
    allowedFor: {
      type: [String],
      enum: ["donor", "patient"],
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Campaign", CampaignSchema);
