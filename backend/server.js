import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import Employee from "./models/employee.js";

dotenv.config();
connectDB();

const app=express();
app.use(cors());
app.use(express.json());

app.post("/api/auth/login", (req, res) => {
    res.status(200).json({ message: "Login successful" });
});

app.post("/api/auth/register", (req, res) => {
    res.status(200).json({ message: "Register successful" });
});

app.get("/api/employees", async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json({ message: "Get all employees", data: employees });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.post("/api/employees", async (req, res) => {
    try {
        const employee = await Employee.create({
            id: req.body.id,
            name: req.body.name,
            designation: req.body.designation,
            joindate: req.body.joindate,
            salary: req.body.salary,
            department: req.body.department,
        });
        res.status(201).json({ message: "Data inserted successfully!", data: employee });
    } catch (err) {
        const status = err.name === "ValidationError" ? 400 : 500;
        res.status(status).json({ message: err.message });
    }
});
app.put("/api/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json({ message: "Employee updated successfully!", data: employee });
    } catch (err) {
        const status = err.name === "ValidationError" || err.name === "CastError" ? 400 : 500;
        res.status(status).json({ message: err.message });
    }
});
app.delete("/api/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json({ message: "Employee deleted successfully!", data: employee });
    } catch (err) {
        const status = err.name === "CastError" ? 400 : 500;
        res.status(status).json({ message: err.message });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});