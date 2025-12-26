import Campaign from "../models/Campaign.js";
import NgoModel from "../models/NgoModel.js";


// ============================
// CREATE Campaign
// ============================
export const createCampaign = async (req, res) => {
  try {
    const { name, location, date, time, description, allowedFor  } = req.body;
    const ngoId = req.params.ngoId; // or  if not using JWT
    const ngo = await NgoModel.findOne({loginId:ngoId}).select("_id")
    // console.log(ngo._id);
    

    if (!name || !location || !date || !time || !description || !allowedFor) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }
    let audience = allowedFor;
    if (typeof allowedFor === "string") {
      audience = JSON.parse(allowedFor);
    }
    if (!Array.isArray(audience) || audience.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Select at least one audience (donor/patient)"
      });
    }

    const campaign = await Campaign.create({
      ngoId:ngo._id,
      name,
      location,
      date,
      time,
      description,
      allowedFor: audience
    });

    return res.status(201).json({
      success: true,
      message: "Campaign created successfully",
      campaign
    });

  } catch (error) {
    console.error("Create campaign error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// ============================
// GET NGO Campaigns
// ============================
export const getNgoCampaigns = async (req, res) => {
  try {
    const ngoId = req.params.ngoId;
    const ngo = await NgoModel.findOne({loginId:ngoId}).select("_id")


    const campaigns = await Campaign.find({ ngoId:ngo._id })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      campaigns
    });

  } catch (error) {
    console.error("Get campaigns error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// ============================
// UPDATE Campaign
// ============================
export const updateCampaign = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, date, time, description, allowedFor  } = req.body;

    const campaign = await Campaign.findById(id);
    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found"
      });
    }

        if (allowedFor) {
      let audience = allowedFor;
      if (typeof allowedFor === "string") {
        audience = JSON.parse(allowedFor);
      }
      campaign.allowedFor = audience;
    }

    campaign.name = name || campaign.name;
    campaign.location = location || campaign.location;
    campaign.date = date || campaign.date;
    campaign.time = time || campaign.time;
    campaign.description = description || campaign.description;

    await campaign.save();

    return res.status(200).json({
      success: true,
      message: "Campaign updated successfully",
      campaign
    });

  } catch (error) {
    console.error("Update campaign error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// ============================
// DELETE Campaign
// ============================
export const deleteCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    const campaign = await Campaign.findById(id);
    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found"
      });
    }

    await Campaign.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Campaign deleted successfully"
    });

  } catch (error) {
    console.error("Delete campaign error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
