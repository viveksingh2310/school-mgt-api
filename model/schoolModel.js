import db from "../config/db.js";
export const addSchool = (school, callback) => {
  const { name, address, latitude, longitude } = school;
  const sql = "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, address, latitude, longitude], callback);
};
export const getAllSchools = async () => {
  const [rows] = await db.query("SELECT * FROM schools");
  return rows;
};
export const getSchoolsByLocation = async (latitude, longitude) => {
  const [rows] = await db.query(
    `
    SELECT 
      id,
      name,
      latitude,
      longitude,
      (6371 * ACOS(
        COS(RADIANS(?)) * COS(RADIANS(latitude)) * COS(RADIANS(longitude) - RADIANS(?)) +
        SIN(RADIANS(?)) * SIN(RADIANS(latitude))
      )) AS distance
    FROM schools
    ORDER BY distance ASC
    `,
    [latitude, longitude, latitude]
  );

  return rows;
};