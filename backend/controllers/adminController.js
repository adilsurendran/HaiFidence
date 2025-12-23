import bcrypt from "bcryptjs";
import Ngo from "../models/NgoModel.js";
import Login from "../models/LoginModel.js";

export const regNGO = async (req, res) => {
  try {
    const {
      name,
      registrationNumber,
      email,
      phone,
      address,
      password
    } = req.body;

    // ---------------------------
    // Basic Validation
    // ---------------------------
    if (
      !name ||
      !registrationNumber ||
      !email ||
      !phone ||
      !address ||
      !password
    ) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // ---------------------------
    // Check existing NGO
    // ---------------------------
    const existingNgo = await Ngo.findOne({
      $or: [{ email }, { registrationNumber }]
    });

    if (existingNgo) {
      return res.status(409).json({
        message: "NGO already exists"
      });
    }

    // ---------------------------
    // Check existing Login
    // ---------------------------
    const existingLogin = await Login.findOne({ username:email });

    if (existingLogin) {
      return res.status(409).json({
        message: "Username already exists"
      });
    }

    // ---------------------------
    // Hash Password
    // ---------------------------
    const hashedPassword = await bcrypt.hash(password, 10);

    // ---------------------------
    // Create Login
    // ---------------------------
    const login = await Login.create({
      username:email,
      password: hashedPassword,
      role: "ngo"
    });

    // ---------------------------
    // Create NGO Profile
    // ---------------------------
    const ngo = await Ngo.create({
      name,
      registrationNumber,
      email,
      phone,
      address,
      loginId: login._id
    });

    return res.status(201).json({
      message: "NGO registered successfully",
      ngoId: ngo._id
    });

  } catch (error) {
    console.error("NGO Registration Error:", error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};

export const getAllNgos = async (req, res) => {
  try {
    const ngos = await Ngo.find()
      .populate("loginId", "username role")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: ngos.length,
      ngos
    });
  } catch (error) {
    console.error("Get NGOs Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch NGOs"
    });
  }
};

export const getNgoById = async (req, res) => {
  try {
    const { id } = req.params;

    const ngo = await Ngo.findById(id);

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found"
      });
    }

    return res.status(200).json({
      success: true,
      ngo
    });
  } catch (error) {
    console.error("Get NGO By ID Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
}; 


// UPDATE NGO
export const updateNgo = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, address } = req.body;

    const ngo = await Ngo.findByIdAndUpdate(
      id,
      { name, phone,address },
      { new: true, runValidators: true }
    );

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "NGO updated successfully",
      ngo
    });
  } catch (error) {
    console.error("Update NGO Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
