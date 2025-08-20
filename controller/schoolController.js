// controllers/schoolController.js
import { addSchool as addSchoolModel, getAllSchools,getSchoolsByLocation } from "../model/schoolModel.js";
// import { calculateDistance } from "../services/distanceService.js";
export const addSchool = (req, res) => {
  const { name, address, latitude, longitude } = req.body;
  if (!name || !address || !latitude || !longitude) {
    return res.status(400).json({ error: "All fields are required" });
  }
  addSchoolModel({ name, address, latitude, longitude }, (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.status(201).json({ message: "School added successfully", schoolId: result.insertId });
  });
  res.status(201).json({ message: "School added successfully"});

};

export const listSchools = async (req, res) => {
  try {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);
    if (isNaN(userLat) || isNaN(userLon)) {
      return res.status(400).json({ error: "Invalid latitude or longitude" });
    }
    const results = await getSchoolsByLocation(userLat, userLon);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};
