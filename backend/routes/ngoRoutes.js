import express from "express";
import {
  createCampaign,
  getNgoCampaigns,
  updateCampaign,
  deleteCampaign
} from "../controllers/campaignController.js";

const NgoRoutes = express.Router();

// NGO Campaign Management
NgoRoutes.post("/campaign/:ngoId",  createCampaign);
NgoRoutes.get("/campaign/:ngoId",  getNgoCampaigns);
NgoRoutes.put("/campaign/:id",  updateCampaign);
NgoRoutes.delete("/campaign/:id",  deleteCampaign);

export default NgoRoutes;
