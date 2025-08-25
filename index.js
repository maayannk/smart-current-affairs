const express = require("express");
const app = express();
const { initializeModels } = require('./models/index');
const userroute = require("./routes/user")

// Call this somewhere in your app startup
initializeModels().then(() => {
  console.log('Models initialized');
});

require('dotenv').config();
app.use(express.json());

const { testConnection } = require('./config/db_config');
testConnection();


app.use('/api/v1',userroute)




app.listen(3000, () => console.log("Server running on port 3000"));