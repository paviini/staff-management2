const mongoose = require('mongoose');



const taskSchema = new mongoose.Schema({
  employeeName: { 
    type: String, 
    required: true 
  }, 
  taskName: { 
    type: String, 
    required: true 
  },
  dueDate: { 
    type: Date, 
    required: true 
  },
  status: { 
    type: String, 
    default: 'Not Started' 
  },
});



const Task = mongoose.model('Task', taskSchema);
module.exports = Task;
