import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    id: String,
    name: String,
    designation: String,
    joindate: Date,
    salary: Number,
    department: String,
});
const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;