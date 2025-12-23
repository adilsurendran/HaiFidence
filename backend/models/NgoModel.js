import mongoose, { Schema } from "mongoose";

const ngoSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      required: true
    },

    address: {
      type: String,
      required: true
    },
    loginId:{
        type:mongoose.Schema.Types.ObjectId, ref:"Login"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Ngo", ngoSchema);
