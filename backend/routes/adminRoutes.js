import express from 'express'
import { createAwarenessPost, createNotification, deleteAwarenessPost, deleteNgo, getAllNgos, getAwarenessPosts, getNgoById, getNotifications, regNGO, toggleDonorStatus, togglePatientStatus, updateAwarenessPost, updateNgo, viewAllDonors, viewallPatients } from '../controllers/adminController.js'
import { upload } from '../middlewares/upload.js';


const adminRoutes = express.Router()

adminRoutes.post("/register/ngo",regNGO)
adminRoutes.get("/getall/ngos", getAllNgos);
adminRoutes.get("/ngos/:id", getNgoById);
adminRoutes.put("/ngos/:id", updateNgo);
adminRoutes.delete("/ngo/:id", deleteNgo);

adminRoutes.put("/patient/status/:loginId", togglePatientStatus);
adminRoutes.get("/viewall/patients", viewallPatients);

adminRoutes.get("/viewall/donors", viewAllDonors);
adminRoutes.put("/donor/status/:loginId", toggleDonorStatus);

adminRoutes.post("/create/awareness",upload.single("image"),createAwarenessPost);
adminRoutes.get("/get/awareness",getAwarenessPosts);
adminRoutes.put("/update/awareness/:id",upload.single("image"),updateAwarenessPost);
adminRoutes.delete("/delete/awareness/:id",deleteAwarenessPost);

adminRoutes.post("/notification", createNotification);
adminRoutes.get("/notification", getNotifications);


export default adminRoutes