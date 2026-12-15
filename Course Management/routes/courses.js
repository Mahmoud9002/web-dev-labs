const express = require('express');
const router = express.Router();
const Course = require('../Models/Course');

router.post('/', async (req, res) => {
  try {
    const newCourse = await Course.create(req.body);
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
    
});

router.get('/:title', async (req, res) => {
    const filter = req.params.title;
    const course = await Course.find({title : filter});
    if(!course){
        return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
});

router.put('/:title', async (req, res) =>{
  const filter = req.params.title;
  const updateBody = req.body;
  const result = await Course.updateOne({title : filter},{$set : updateBody});
  if(result.matchedCount === 0){
    return res.status(404).json({message: 'course not found'});
  }
  return res.json({message: 'course updated successfully', result});
});

router.delete('/:title', async (req, res) =>{
  const filter = req.params.title;
  const result = await Course.deleteOne({name : filter});
  if(result.matchedCount === 0){
    return res.status(404).json({message: 'course not found'});
  }
  return res.json({message: 'course deleted successfully', result});
});

module.exports = router;