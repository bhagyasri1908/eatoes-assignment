const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  category: {
    type: String,
    enum: ['Appetizer', 'Main Course', 'Dessert', 'Beverage'],
    required: true
  },
  price: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true },
  ingredients: { type: [String], default: [] },
  description: { type: String, default: '' }
}, { timestamps: true });

// Create a text index for searching name and ingredients
menuItemSchema.index({ name: 'text', ingredients: 'text' });

module.exports = mongoose.model('MenuItem', menuItemSchema);