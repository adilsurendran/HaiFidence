import express from "express";
import { getAwarenessByRole } from "../controllers/commonController.js";

const commonRouter = express.Router();

commonRouter.get("/get/role/based/awareness/:role", getAwarenessByRole);

export default commonRouter;
