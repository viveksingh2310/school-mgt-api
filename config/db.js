// import mysql from "mysql2";
// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "Vivek123@",
//   database: "school_db"
// });
// db.connect((err) => {
//   if (err) throw err;
//   console.log("✅ MySQL connected...");
// });
// export default db;
// import mysql from 'mysql2/promise';
// const pool = mysql.createPool({
//   host: '192.168.1.50', // e.g. '123.45.67.89' or 'db.example.com'
//   user: 'api_user',
//   password: 'Vivek123@', // replace with the actual password
//   database: 'mydatabase',             // replace with your database name
//   waitForConnections: true,
//   connectionLimit: 10,   // max connections in pool
//   queueLimit: 0          // unlimited queueing
// });
// // Export a function to query the database
// export async function query(sql, params) {
//   const [rows] = await pool.execute(sql, params);
//   return rows;
// }
// export default pool;
import mysql from 'mysql2/promise';
// Use connection string (URI)
const pool = mysql.createPool(
  'mysql://api_user:Vivek123@@192.168.1.6:3306/school_db'
);
// Export a function to query the database
export async function query(sql, params) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}
export default pool;