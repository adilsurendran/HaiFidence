import bcrypt from "bcryptjs";
import Donor from "../models/DonorModel.js";
import Login from "../models/LoginModel.js";

export const registerDonor = async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      phone,
      address,
      bloodGroup,
      email,
      password
    } = req.body;

    // ---------------------------
    // Validation
    // ---------------------------
    if (
      !name ||
      !age ||
      !gender ||
      !phone ||
      !address ||
      !bloodGroup ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (age < 18) {
      return res.status(400).json({
        message: "Donor must be at least 18 years old"
      });
    }

    // ---------------------------
    // Check existing donor/login
    // ---------------------------
    const existingLogin = await Login.findOne({ username: email });

    if (existingLogin) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    // ---------------------------
    // Hash password
    // ---------------------------
    const hashedPassword = await bcrypt.hash(password, 10);

    // ---------------------------
    // Create Login
    // ---------------------------
    const login = await Login.create({
      username: email,
      password: hashedPassword,
      role: "donor"
    });

    // ---------------------------
    // Create Donor
    // ---------------------------
    const donor = await Donor.create({
      name,
      age,
      gender,
      phone,
      address,
      bloodGroup,
      email,
      loginId: login._id
    });

    return res.status(201).json({
      message: "Donor registered successfully",
      donorId: donor._id
    });

  } catch (error) {
    console.error("Donor Registration Error:", error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};

import Patient from "../models/PatientModel.js";


export const registerPatient = async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      bloodGroup,
      disease,
      phone,
      address,
      email,
      password
    } = req.body;

    // ---------------------------
    // Validation
    // ---------------------------
    if (
      !name ||
      !age ||
      !gender ||
      !bloodGroup ||
      !phone ||
      !address ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message: "All required fields must be provided"
      });
    }

    // ---------------------------
    // Check existing login
    // ---------------------------
    const existingLogin = await Login.findOne({ username: email });

    if (existingLogin) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    // ---------------------------
    // Hash password
    // ---------------------------
    const hashedPassword = await bcrypt.hash(password, 10);

    // ---------------------------
    // Create Login
    // ---------------------------
    const login = await Login.create({
      username: email,
      password: hashedPassword,
      role: "patient"
    });

    // ---------------------------
    // Create Patient
    // ---------------------------
    const patient = await Patient.create({
      name,
      age,
      gender,
      bloodGroup,
      disease,
      phone,
      address,
      email,
      loginId: login._id
    });

    return res.status(201).json({
      message: "Patient registered successfully",
      patientId: patient._id
    });

  } catch (error) {
    console.error("Patient Registration Error:", error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};


export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // ---------------------------
    // Basic validation
    // ---------------------------
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required"
      });
    }

    // ---------------------------
    // Find login record
    // ---------------------------
    const user = await Login.findOne({ username });

    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    // ---------------------------
    // Compare password
    // ---------------------------
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    // ---------------------------
    // Success response (NO TOKEN)
    // ---------------------------
    return res.status(200).json({
      loginId: user._id,
      role: user.role
    });

  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};
