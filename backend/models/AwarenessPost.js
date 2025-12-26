import mongoose from "mongoose";

const AwarenessPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    image: {
      type: String, // Cloudinary URL or image path
      default: null
    },

    visibleTo: {
      type: [String],
      enum: ["admin", "ngo", "patient", "donor"],
      default: ["admin", "ngo", "patient", "donor"]
    }
  },
  { timestamps: true }
);

export default mongoose.model("AwarenessPost", AwarenessPostSchema);
