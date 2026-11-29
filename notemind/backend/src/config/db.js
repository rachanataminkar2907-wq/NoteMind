const mongoose = require('mongoose');

async function connectDB(uri, { retries = 12, delay = 3000 } = {}) {
  mongoose.set('strictQuery', true);
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log('[db] connected to MongoDB');
      return mongoose.connection;
    } catch (err) {
      console.warn(`[db] attempt ${attempt}/${retries} failed: ${err.message}`);
      if (attempt === retries) throw err;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  return null;
}

module.exports = { connectDB };
