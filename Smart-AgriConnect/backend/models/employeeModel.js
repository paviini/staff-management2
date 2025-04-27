const mongoose = require('mongoose');


const employeeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  role: {
     type: String, 
     required: true 
    },
  salary: { 
    type: Number, 
    required: true 
  },
  joinDate: { 
    type: Date, 
    default: Date.now 
  },
});



const Employee = mongoose.model('Employee', employeeSchema);
module.exports = Employee;
