const express = require('express');
const mongoose = require('mongoose');
const route = require('./routes/courses');
const app = express();
const url = 'mongodb+srv://mahmoudgaafar63_db_user:jOa9RHxXf830yng3@cluster0.wrzepyo.mongodb.net/udemy_courses?appName=Cluster0'


app.use(express.json());

const connectDB = async () => {
  try {
    await mongoose.connect(url);
    console.log('Successful Connection to MongoDB Atlas');
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
  }
};

connectDB();
app.use('/courses', route);

app.listen(5000, () => {
  console.log(`Server is running on http://localhost:5000`);
});