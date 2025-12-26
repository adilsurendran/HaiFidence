import bcrypt from "bcryptjs";
import Ngo from "../models/NgoModel.js";
import Login from "../models/LoginModel.js";
import PatientModel from "../models/PatientModel.js";
import DonorModel from "../models/DonorModel.js";
import NgoModel from "../models/NgoModel.js";
import LOGIN from "../models/LoginModel.js";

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


export const viewallPatients = async (req, res) => {
  try {
    const patients = await PatientModel.find()
      .populate("loginId", "status role username")
      .sort({ createdAt: -1 });

    return res.json(patients);
  } catch (e) {
    console.error("Error:", e);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const togglePatientStatus = async (req, res) => {
  try {
    // console.log("hiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii");
    
    const { loginId } = req.params;
    const { status } = req.body; // approved | blocked
    console.log(loginId,status);
    

    await Login.findByIdAndUpdate(loginId, { status });

    return res.json({
      success: true,
      message: `Patient ${status === "blocked" ? "blocked" : "unblocked"}`
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false });
  }
};



export const viewAllDonors = async (req, res) => {
  try {
    const donors = await DonorModel.find()
      .populate("loginId", "status role username")
      .sort({ createdAt: -1 });

    return res.json(donors);
  } catch (e) {
    console.error("Error:", e);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


export const toggleDonorStatus = async (req, res) => {
  try {
    const { loginId } = req.params;
    const { status } = req.body; // approved | blocked

    await Login.findByIdAndUpdate(loginId, { status });

    return res.json({
      success: true,
      message: `Donor ${status === "blocked" ? "blocked" : "unblocked"}`
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ success: false });
  }
};

export const deleteNgo = async (req, res) => {
  const { id } = req.params;

  try {
    // 1️⃣ Find NGO
    const ngo = await NgoModel.findById(id).select("loginId");

    // 2️⃣ If NGO not found
    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found"
      });
    }

    // 3️⃣ Delete linked login (if exists)
    if (ngo.loginId) {
      await LOGIN.findByIdAndDelete(ngo.loginId);
    }

    // 4️⃣ Delete NGO
    await NgoModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "NGO deleted successfully"
    });

  } catch (e) {
    console.error("Delete NGO error:", e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

import AwarenessPost from "../models/AwarenessPost.js";

// export const createAwarenessPost = async (req, res) => {
//   try {
//     const { title, description, visibleTo } = req.body;

//     if (!title || !description) {
//       return res.status(400).json({
//         success: false,
//         message: "Title and description are required"
//       });
//     }

//     const post = await AwarenessPost.create({
//       title,
//       description,
//       image: req.file?.path || null,
//       visibleTo: visibleTo || ["admin", "ngo", "patient", "donor"]
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Awareness post published successfully",
//       post
//     });

//   } catch (error) {
//     console.error("Create awareness error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error"
//     });
//   }
// };
export const createAwarenessPost = async (req, res) => {
  try {
    let { title, description, visibleTo } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required"
      });
    }

    // ✅ Parse visibleTo (comes as string from FormData)
    if (visibleTo) {
      visibleTo = JSON.parse(visibleTo);
    }

    if (!Array.isArray(visibleTo) || visibleTo.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one audience"
      });
    }

    const post = await AwarenessPost.create({
      title,
      description,
      image: req.file ? `/uploads/${req.file.filename}` : null,
      visibleTo
    });

    return res.status(201).json({
      success: true,
      message: "Awareness post published successfully",
      post
    });

  } catch (error) {
    console.error("Create awareness error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


export const getAwarenessPosts = async (req, res) => {
  try {
    

    const posts = await AwarenessPost.find().sort({ createdAt: -1 })    

    return res.status(200).json({
      success: true,
      posts
    });

  } catch (error) {
    console.error("Get awareness error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


import fs from "fs";
import path from "path";

export const updateAwarenessPost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // 1️⃣ Find existing post
    const post = await AwarenessPost.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Awareness post not found"
      });
    }

    // 2️⃣ Update fields
    post.title = title || post.title;
    post.description = description || post.description;

    // 3️⃣ If new image uploaded → delete old image
    if (req.file) {
      if (post.image) {
        const oldImagePath = path.join(
          process.cwd(),
          post.image.replace("/", "")
        );

        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }

      post.image = `/uploads/${req.file.filename}`;
    }

    await post.save();

    return res.status(200).json({
      success: true,
      message: "Awareness post updated successfully",
      post
    });

  } catch (error) {
    console.error("Update awareness error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const deleteAwarenessPost = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Find post
    const post = await AwarenessPost.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Awareness post not found"
      });
    }

    // 2️⃣ Delete image from uploads
    if (post.image) {
      const imagePath = path.join(
        process.cwd(),
        post.image.replace("/", "")
      );

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // 3️⃣ Delete DB record
    await AwarenessPost.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Awareness post deleted successfully"
    });

  } catch (error) {
    console.error("Delete awareness error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

import AdminNotification from "../models/AdminNotification.js";

// -----------------------------
// Create Notification
// -----------------------------
export const createNotification = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required"
      });
    }

    const notification = await AdminNotification.create({ message });

    return res.status(201).json({
      success: true,
      message: "Notification added successfully",
      notification
    });

  } catch (error) {
    console.error("Create notification error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// -----------------------------
// Get Recent Notifications
// -----------------------------
export const getNotifications = async (req, res) => {
  try {
    const notifications = await AdminNotification.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      notifications
    });

  } catch (error) {
    console.error("Get notifications error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
