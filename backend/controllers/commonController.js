import AwarenessPost from "../models/AwarenessPost.js";

export const getAwarenessByRole = async (req, res) => {
  try {
    const { role } = req.params; // ngo | donor | patient
    // console.log("Awareness role:", role);

    if (!role) {
      return res.status(400).json({
        success: false,
        message: "Role is required"
      });
    }

    const posts = await AwarenessPost.find({
      visibleTo: role
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      posts
    });

  } catch (error) {
    console.error("Get awareness by role error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
