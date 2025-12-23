import express from "express";
import { login, registerDonor, registerPatient } from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/donor/register", registerDonor);
authRouter.post("/patient/register", registerPatient);
authRouter.post("/login", login);

export default authRouter;
