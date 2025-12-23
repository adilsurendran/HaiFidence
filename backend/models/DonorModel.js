import mongoose, { Schema } from "mongoose";

const donorSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    age: {
      type: Number,
      required: true,
      min: 18
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    address: {
      type: String,
      required: true
    },

    bloodGroup: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    loginId: {
      type: Schema.Types.ObjectId,
      ref: "Login",
      required: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Donor", donorSchema);
