import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
    username: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
      enum: ["admin", "ngo", "donor", "patient"]
    },
    status:{
      type: String,
      enum:["approved", "blocked"],
      default:"approved"
    }
},
  { timestamps: true })

  const LOGIN = mongoose.model("Login",loginSchema)
  export default LOGIN