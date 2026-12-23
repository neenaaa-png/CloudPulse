const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  service: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  severity: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium',
    required: true
  },
  status: {
    type: String,
    enum: ['Open', 'Investigating', 'Resolved'],
    default: 'Open',
    required: true
  },
  assignedTo: {
    type: String,
    trim: true,
    maxlength: 100,
    default: ''
  },
  resolutionNotes: {
    type: String,
    trim: true,
    maxlength: 2000,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Incident', incidentSchema);