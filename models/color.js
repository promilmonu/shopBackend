const mongoose = require('mongoose');

const colorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  hexCode: String,
  
});

module.exports = mongoose.model('Color', colorSchema);
