const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');

const seedData = async () => {
  try {
    // Clear existing data
    await MenuItem.deleteMany();
    await Order.deleteMany();

    // Sample menu items
    const menuItems = [
      {
        name: 'Margherita Pizza',
        category: 'Main Course',
        price: 12.99,
        ingredients: ['Tomato Sauce', 'Mozzarella', 'Basil'],
        description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil'
      },
      {
        name: 'Caesar Salad',
        category: 'Appetizer',
        price: 8.99,
        ingredients: ['Romaine Lettuce', 'Croutons', 'Parmesan', 'Caesar Dressing'],
        description: 'Fresh romaine lettuce with croutons and parmesan cheese'
      },
      {
        name: 'Chocolate Brownie',
        category: 'Dessert',
        price: 5.99,
        ingredients: ['Chocolate', 'Flour', 'Sugar', 'Butter'],
        description: 'Rich chocolate brownie served warm'
      },
      {
        name: 'Coca Cola',
        category: 'Beverage',
        price: 2.99,
        ingredients: ['Carbonated Water', 'Sugar', 'Caffeine'],
        description: 'Classic cola drink'
      }
    ];

    const createdItems = await MenuItem.insertMany(menuItems);
    console.log('Menu items seeded');

    // Sample orders
    const orders = [
      {
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        items: [
          { menuItem: createdItems[0]._id, quantity: 2, price: 12.99 },
          { menuItem: createdItems[1]._id, quantity: 1, price: 8.99 }
        ],
        totalAmount: 34.97,
        status: 'Delivered'
      },
      {
        customerName: 'Jane Smith',
        customerEmail: 'jane@example.com',
        items: [
          { menuItem: createdItems[2]._id, quantity: 1, price: 5.99 },
          { menuItem: createdItems[3]._id, quantity: 2, price: 2.99 }
        ],
        totalAmount: 11.97,
        status: 'Pending'
      }
    ];

    await Order.insertMany(orders);
    console.log('Orders seeded');

    console.log('Database seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();