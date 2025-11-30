const mongoose = require('mongoose');

// =========== database config =========== //

const database = mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log('Database is connected'))
  .catch(error => console.log(error.message));

module.exports = database