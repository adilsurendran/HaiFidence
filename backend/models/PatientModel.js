import mongoose, { Schema } from "mongoose";

const patientSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    age: {
      type: Number,
      required: true,
      min: 1
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true
    },

    bloodGroup: {
      type: String,
      required: true,
    },

    disease: {
      type: String,
      default: ""
    },

    phone: {
      type: String,
      required: true
    },

    address: {
      type: String,
      required: true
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

export default mongoose.model("Patient", patientSchema);
