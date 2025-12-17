const mongoose = require('mongoose');

const configurationSchema = new mongoose.Schema({
  // INDEXED CUSTOM ID FOR PERFORMANCE OPTIMIZATION
  configId: {
    type: String,
    index: true, 
  },
  
  // EXPLICIT FIELD DEFINITION FOR UPDATES
  remark: {
    type: String,
  },
}, { strict: false }); // ALLOWS DYNAMIC FIELDS (LIKE THE MATRIX DATA) WITHOUT SCHEMA VALIDATION

module.exports = mongoose.model('Configuration', configurationSchema);