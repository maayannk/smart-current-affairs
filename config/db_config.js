const { Sequelize } = require('sequelize');
require('dotenv').config();

// Environment variables validation
const requiredEnvVars = ['DB_NAME', 'DB_USER', 'DB_PASSWORD'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.error(`❌ Missing required environment variables: ${missingVars.join(', ')}`);
  console.error('Please check your .env file contains all required database variables.');
  process.exit(1);
}

// Create Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  String(process.env.DB_PASSWORD),
  {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    dialect: 'postgres',
    logging: false, // 🚀 Disable all SQL query logging
    pool: {
      max: 10,        // Maximum number of connections in pool
      min: 0,         // Minimum number of connections in pool
      acquire: 30000, // Maximum time to get connection (30 seconds)
      idle: 10000     // Maximum idle time (10 seconds)
    },
    dialectOptions: {
      // SSL configuration for production environments
      ssl: process.env.NODE_ENV === 'production' ? {
        require: true,
        rejectUnauthorized: false
      } : false
    },
    define: {
      // Global model options
      timestamps: true,      // Add createdAt and updatedAt by default
      underscored: false,    // Use camelCase instead of snake_case
      freezeTableName: true  // Prevent Sequelize from pluralizing table names
    }
  }
);

// Test database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connected successfully');
    console.log(`📍 Connected to: ${process.env.DB_NAME} at ${process.env.DB_HOST}:${process.env.DB_PORT || 5432}`);
    return true;
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error.message);
    
    // Specific error handling
    if (error.name === 'SequelizeConnectionRefusedError') {
      console.error('💡 Tip: Check if PostgreSQL server is running');
    } else if (error.name === 'SequelizeAccessDeniedError') {
      console.error('💡 Tip: Check your database credentials');
    } else if (error.name === 'SequelizeHostNotFoundError') {
      console.error('💡 Tip: Check your database host configuration');
    }
    
    return false;
  }
};

// Close database connection gracefully
const closeConnection = async () => {
  try {
    await sequelize.close();
    console.log('✅ Database connection closed successfully');
  } catch (error) {
    console.error('❌ Error closing database connection:', error.message);
  }
};

// Handle process termination gracefully
process.on('SIGINT', async () => {
  console.log('\n🛑 Received SIGINT. Closing database connection...');
  await closeConnection();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Received SIGTERM. Closing database connection...');
  await closeConnection();
  process.exit(0);
});

module.exports = { 
  sequelize, 
  testConnection,
  closeConnection,
  Sequelize // Export Sequelize constructor for use in models
};
