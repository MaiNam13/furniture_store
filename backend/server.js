import app from './src/app.js';
import { sequelize } from './src/models/index.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Sync database (creates/alters tables if needed)
    await sequelize.sync({ alter: true });
    console.log('Database synced with alter: true.');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
    console.log('Starting server in fallback mode (database offline)...');
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} (Database offline)`);
    });
  }
};

startServer();

// Database is now online, triggered restart
