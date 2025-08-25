const { sequelize, testConnection } = require('../config/db_config');

// Import all models
const User = require('./user');

// Initialize database and sync all models
const initializeModels = async () => {
  try {
    // Test database connection first
    console.log('🔄 Testing database connection...');
    await testConnection();
    
    // Sync all models
    console.log('🔄 Syncing all models...');
    await sequelize.sync({ alter: true,  force : false});
    console.log('✅ All models synced successfully');
    
    return true;
  } catch (error) {
    console.error('❌ Model initialization failed:', error.message);
    return false;
  }
};

// Export models and initialize function
module.exports = {
  User,
  sequelize,
  initializeModels
};