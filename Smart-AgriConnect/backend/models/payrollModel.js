const mongoose = require('mongoose');


const payrollSchema = new mongoose.Schema({
  employeeId: { 
    type: mongoose.Schema.Types.ObjectId, ref: 'Employee', 
    required: true 
  }, 
  month: { 
    type: String, 
    required: true 
  }, 
  year: { 
    type: Number, 
    required: true 
  }, 
  salary: { 
    type: Number, 
    required: true 
  }, 
  bonus: { 
    type: Number, 
    default: 0 
  }, 
  deductions: { 
    type: Number, 
    default: 0 
  }, 
  netSalary: { 
    type: Number, 
    required: true 
  }, 
});

const Payroll = mongoose.model('Payroll', payrollSchema);
module.exports = Payroll;
