// const express = require('express');
// const mongoose = require('mongoose');
// const router = express.Router();
// const Employee = require('../models/employeeModel');
// const Attendance = require('../models/attendanceModel');
// const Task = require('../models/taskModel');


// router.get('/employees', async (req, res) => {
//   try {
//     const employees = await Employee.find();
//     res.json({ employees });
//   } catch (error) {
//     console.error('Error fetching employees:', error);
//     res.status(500).json({ message: 'Error fetching employees' });
//   }
// });


// router.get('/attendance', async (req, res) => {
//   try {
//     const attendanceRecords = await Attendance.find().populate('employeeId');
//     res.json({ attendanceRecords });
//   } catch (error) {
//     console.error('Error fetching attendance records:', error);
//     res.status(500).json({ message: 'Error fetching attendance records' });
//   }
// });


// router.get('/tasks', async (req, res) => {
//   try {
//     const tasks = await Task.find().populate('employeeId');
//     res.json({ tasks });
//   } catch (error) {
//     console.error('Error fetching tasks:', error);
//     res.status(500).json({ message: 'Error fetching tasks' });
//   }
// });


// router.post('/employees', async (req, res) => {
//   try {
//     const { name, role, salary, joinDate } = req.body;

  
//     if (!name || !role || !salary || !joinDate) {
//       return res.status(400).json({ message: 'All fields (name, role, salary, joinDate) are required' });
//     }

//     const newEmployee = new Employee({ name, role, salary, joinDate });
//     await newEmployee.save();

//     res.status(201).json({ message: 'Employee added successfully' });
//   } catch (error) {
//     console.error('Error adding employee:', error);
//     res.status(500).json({ message: 'Error adding employee' });
//   }
// });


// router.post('/attendance', async (req, res) => {
//   try {
//     const { employeeId, status } = req.body;

    
//     if (!employeeId || !status) {
//       return res.status(400).json({ message: 'Employee ID and Status are required' });
//     }

//     if (!mongoose.Types.ObjectId.isValid(employeeId)) {
//       return res.status(400).json({ message: 'Invalid employee ID' });
//     }

    
//     const employee = await Employee.findById(employeeId);
//     if (!employee) {
//       return res.status(404).json({ message: 'Employee not found' });
//     }

//     const newAttendance = new Attendance({ employeeId, status });
//     await newAttendance.save();
//     res.status(201).json({ message: 'Attendance added successfully' });
//   } catch (error) {
//     console.error('Error adding attendance:', error);
//     res.status(500).json({ message: 'Error adding attendance' });
//   }
// });


// router.post('/tasks', async (req, res) => {
//   try {
//     const newTask = new Task(req.body);
//     await newTask.save();
//     res.status(201).json({ message: 'Task assigned successfully' });
//   } catch (error) {
//     console.error('Error assigning task:', error);
//     res.status(500).json({ message: 'Error assigning task' });
//   }
// });

// router.put('/employees/:id', async (req, res) => {
//   try {
//     const { name, role, salary, joinDate } = req.body;
//     const { id } = req.params;

    
//     if (!name || !role || !salary || !joinDate) {
//       return res.status(400).json({ message: 'All fields (name, role, salary, joinDate) are required' });
//     }

//     const updatedEmployee = await Employee.findByIdAndUpdate(id, { name, role, salary, joinDate }, { new: true });

//     if (!updatedEmployee) {
//       return res.status(404).json({ message: 'Employee not found' });
//     }

//     res.json({ message: 'Employee updated successfully', employee: updatedEmployee });
//   } catch (error) {
//     console.error('Error updating employee:', error);
//     res.status(500).json({ message: 'Error updating employee' });
//   }
// });


// router.delete('/employees/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deletedEmployee = await Employee.findByIdAndDelete(id);

//     if (!deletedEmployee) {
//       return res.status(404).json({ message: 'Employee not found' });
//     }

//     res.json({ message: 'Employee deleted successfully' });
//   } catch (error) {
//     console.error('Error deleting employee:', error);
//     res.status(500).json({ message: 'Error deleting employee' });
//   }
// });


// module.exports = router;
