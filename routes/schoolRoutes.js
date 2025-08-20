import { Router } from "express";
import { addSchool, listSchools } from "../controller/schoolController.js";

const router = Router();
router.post("/addSchool", addSchool);
router.get("/listSchools", listSchools);
export default router;