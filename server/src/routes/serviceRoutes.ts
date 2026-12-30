import express from "express";
import {getServices,getServiceById,createService,updateService,deleteService,} from "../controllers/serviceController";

import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";
const router = express.Router();
router.get("/", getServices);
router.get("/:id", getServiceById);

router.post("/", authMiddleware, adminMiddleware, createService);
router.put("/:id", authMiddleware, adminMiddleware, updateService);
router.delete("/:id", authMiddleware, adminMiddleware, deleteService);

export default router;