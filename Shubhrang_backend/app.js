const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('./DB/ConnectDB');
app = express();
// Router
const PageRouter = require('./Router/PageRouter');
const port = process.env.PORT || 5001;

app.use('/api/v1/page', PageRouter);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, console.log(`Server is listening on port ${port}...`));
  } catch (error) {
    console.log(error);
  }
};
start();
