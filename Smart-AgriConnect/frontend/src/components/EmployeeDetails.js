import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Fetch employee details first
    axios.get(`http://localhost:5000/employees/${id}`)
      .then(response => {
        setEmployee(response.data);

        const employeeName = response.data.name;

        // Fetch ALL tasks and filter by employee name
        axios.get('http://localhost:5000/tasks')
          .then(taskResponse => {
            const employeeTasks = taskResponse.data.filter(
              task => task.employeeName === employeeName
            );
            setTasks(employeeTasks);
          })
          .catch(error => {
            console.error('Error fetching tasks:', error);
          });

      })
      .catch(error => {
        console.error('Error fetching employee:', error);
      });
  }, [id]);

  if (!employee) return <div>Loading...</div>;

  return (
    <div>
      <Navbar />
      <h2>Employee Details</h2>
      <div className="details-card">
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Role:</strong> {employee.role}</p>
        <p><strong>Salary:</strong> Rs. {employee.salary}</p>
        <p><strong>Attendance:</strong> {Math.random() > 0.5 ? "Present" : "Leave"}</p>

        {/* Display tasks */}
        <div>
          <strong>Assigned Tasks:</strong>
          <ul>
            {tasks.length > 0 ? (
              tasks.map((task, index) => (
                <li key={task._id}>
                  {task.taskName} (Due: {new Date(task.dueDate).toLocaleDateString()}) - {task.status}
                </li>
              ))
            ) : (
              <li>No tasks assigned</li>
            )}
          </ul>
        </div>

        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
};

export default EmployeeDetails;
