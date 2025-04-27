import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "../css/style.css";

const HRDashboard = () => {
  const [employeeCount, setEmployeeCount] = useState(0);
  const [departmentCount, setDepartmentCount] = useState(0);
  const [monthlyPay, setMonthlyPay] = useState(0);
  const [averageSalary, setAverageSalary] = useState(0); 
  const [presentCount, setPresentCount] = useState(0);
  const [absentCount, setAbsentCount] = useState(0);
  const [onLeaveCount, setOnLeaveCount] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);

  
  useEffect(() => {
  
    axios.get('http://localhost:5000/employees')
      .then(response => {
        const employeeData = response.data;
        setEmployees(employeeData);
        setEmployeeCount(employeeData.length);

        
        const totalPay = employeeData.reduce((total, employee) => total + employee.salary, 0);
        setMonthlyPay(totalPay);

        
        const avgSalary = totalPay / employeeData.length;
        setAverageSalary(avgSalary);
      })
      .catch(error => console.error('Error fetching employees:', error));

    
    axios.get('http://localhost:5000/departments')
      .then(response => {
        setDepartmentCount(response.data.length);
      })
      .catch(error => console.error('Error fetching departments:', error));

    
    axios.get('http://localhost:5000/attendance')
      .then(response => {
        const attendance = response.data;
        setPresentCount(attendance.filter(record => record.status === 'Present').length);
        setAbsentCount(attendance.filter(record => record.status === 'Absent').length);
        setOnLeaveCount(attendance.filter(record => record.status === 'On Leave').length);
      })
      .catch(error => console.error('Error fetching attendance:', error));

    
    axios.get('http://localhost:5000/tasks')
      .then(response => {
        setTasks(response.data);
      })
      .catch(error => console.error('Error fetching tasks:', error));
  }, []);

  const taskStatusCount = {
    Pending: tasks.filter(task => task.status === 'Pending').length,
    'In Progress': tasks.filter(task => task.status === 'In Progress').length,
    Completed: tasks.filter(task => task.status === 'Completed').length,
  };

  
  return (
    <div className="dashboard">
    
      <div className="sidebar">
        <h2>HR management </h2>
        <ul>
          <li><Link to="/employees">Employees</Link></li>
          <li><Link to="/tasks">Task</Link></li>
          <li><Link to="/attendance">Attendance</Link></li>
        </ul>
      </div>

      
      <div className="main-content">
        <header className="header">
          <div>Welcome, Admin</div>
          <button>Logout</button>
        </header>

        <section className="overview">
          <h2>Dashboard Overview</h2>
          <div className="card-container">
            <div className="card">
              <h3>Total Employees</h3>
              <p>{employeeCount}</p>
            </div>
            <div className="card">
              <h3>Total Payroll</h3>
              <p>Rs.{monthlyPay}</p>
            </div>
            <div className="card">
              <h3>Average Salary</h3>
              <p>Rs.{averageSalary.toFixed(2)}</p> 
            </div>
            
          </div>
        </section>

   
    
         
      
        <section className="leave-details">
          <h2>Leave Details</h2>
          <div className="card">
            <h3>Present</h3>
            <p>{presentCount}</p>
          </div>
          <div className="leave-card approved">
            <h3>Leave Approved</h3>
            <p>{presentCount}</p>
          </div>
          <div className="leave-card rejected">
            <h3>Leave Rejected</h3>
            <p>{absentCount}</p>
          </div>
        </section>

        {/* Task Overview */}
        <section className="task-overview">
          <h2>Task Overview</h2>
          <div className="card">
            <h3>Pending Tasks</h3>
            <p>{taskStatusCount.Pending}</p>
          </div>
          <div className="task-card in-progress">
            <h3>In Progress Tasks</h3>
            <p>{taskStatusCount['In Progress']}</p>
          </div>
          <div className="task-card completed">
            <h3>Completed Tasks</h3>
            <p>{taskStatusCount.Completed}</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HRDashboard;
