import express from 'express'
import { getAllNgos, getNgoById, regNGO, updateNgo } from '../controllers/adminController.js'


const adminRoutes = express.Router()

adminRoutes.post("/register/ngo",regNGO)
adminRoutes.get("/getall/ngos", getAllNgos);
adminRoutes.get("/ngos/:id", getNgoById);
adminRoutes.put("/ngos/:id", updateNgo);

export default adminRoutes