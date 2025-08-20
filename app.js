import express from "express";
import bodyParser from "body-parser";
import schoolRoutes from "./routes/schoolRoutes.js";

const app = express();
app.use(bodyParser.json());
app.use("/api", schoolRoutes);
app.get("/",(req,res)=>{
    res.send("Hello Welcome to the School Mgt API built for internship project only. Use /api/listSchools to get the list of all the schools associated in the current MYSQL database")
})
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));