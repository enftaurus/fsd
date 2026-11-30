const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: Number, required: true },
  branch: String,
  marks: Number,
})

module.exports = mongoose.model('Student', studentSchema)
