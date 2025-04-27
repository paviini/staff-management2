const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

//App setup
const app = express();


//Middleware
app.use(bodyParser.json());
app.use(cors());


//Connect to MongoDB
mongoose.connect('mongodb+srv://admin:admin@nikshan.rdttf.mongodb.net/', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB', err));


//Import models
const Employee = require('./models/employeeModel');
const Attendance = require('./models/attendanceModel');
const Task = require('./models/taskModel');


//Employee routes
app.post('/employees', async (req, res) => {
  const employee = new Employee(req.body);
  try {
    await employee.save();
    res.status(201).send(employee);
  } catch (err) {
    res.status(400).send(err);
  }
});

app.get('/employees', async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).send(employees);
  } catch (err) {
    res.status(500).send('Error fetching employees');
  }
});

app.get('/employees/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).send('Employee not found');
    res.status(200).send(employee);
  } catch (err) {
    res.status(500).send('Error fetching employee');
  }
});

app.put('/employees/:id', async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedEmployee) return res.status(404).send('Employee not found');
    res.status(200).send(updatedEmployee);
  } catch (err) {
    res.status(500).send('Error updating employee');
  }
});

app.delete('/employees/:id', async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmployee) return res.status(404).send('Employee not found');
    res.status(200).send('Employee deleted');
  } catch (err) {
    res.status(500).send('Error deleting employee');
  }
});


//Attendance routes
app.post('/attendance', async (req, res) => {
  const { employeeName, status, date } = req.body;
  const attendance = new Attendance({ employeeName, status, date });
  try {
    await attendance.save();
    res.status(201).send(attendance);
  } catch (err) {
    res.status(400).send('Error adding attendance');
  }
});

app.get('/attendance', async (req, res) => {
  try {
    const attendanceRecords = await Attendance.find();
    res.status(200).send(attendanceRecords);
  } catch (err) {
    res.status(500).send('Error fetching attendance');
  }
});

app.get('/attendance/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);
    if (!attendance) return res.status(404).send('Attendance record not found');
    res.status(200).send(attendance);
  } catch (err) {
    res.status(500).send('Error fetching attendance');
  }
});

app.put('/attendance/:id', async (req, res) => {
  const { status, date } = req.body;
  try {
    const updatedAttendance = await Attendance.findByIdAndUpdate(req.params.id, { status, date }, { new: true });
    if (!updatedAttendance) return res.status(404).send('Attendance record not found');
    res.status(200).send(updatedAttendance);
  } catch (err) {
    res.status(500).send('Error updating attendance');
  }
});

app.delete('/attendance/:id', async (req, res) => {
  try {
    const deletedAttendance = await Attendance.findByIdAndDelete(req.params.id);
    if (!deletedAttendance) return res.status(404).send('Attendance record not found');
    res.status(200).send('Attendance record deleted');
  } catch (err) {
    res.status(500).send('Error deleting attendance');
  }
});


//Task routes
app.post('/tasks', async (req, res) => {
  const { employeeName, taskName, dueDate, status } = req.body;
  const task = new Task({ employeeName, taskName, dueDate, status });
  try {
    await task.save();
    res.status(201).send(task);
  } catch (err) {
    res.status(400).send('Error assigning task');
  }
});

app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).send(tasks);
  } catch (err) {
    res.status(500).send('Error fetching tasks');
  }
});

app.get('/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).send('Task not found');
    res.status(200).send(task);
  } catch (err) {
    res.status(500).send('Error fetching task');
  }
});

app.put('/tasks/:id', async (req, res) => {
  const { employeeName, taskName, dueDate, status } = req.body;
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, { employeeName, taskName, dueDate, status }, { new: true });
    if (!updatedTask) return res.status(404).send('Task not found');
    res.status(200).send(updatedTask);
  } catch (err) {
    res.status(500).send('Error updating task');
  }
});

app.delete('/tasks/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) return res.status(404).send('Task not found');
    res.status(200).send('Task deleted');
  } catch (err) {
    res.status(500).send('Error deleting task');
  }
});

//Start the server
const port = 5000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
}); 
