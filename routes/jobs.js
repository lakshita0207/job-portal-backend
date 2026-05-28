const express = require('express')
const router = express.Router()
const Job = require('../models/Job')

// Get All Jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().populate('recruiter', 'name email')
    res.json(jobs)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Post New Job
router.post('/', async (req, res) => {
  try {
    const { title, company, location, salary, type, description, recruiter } = req.body
    const job = await Job.create({ title, company, location, salary, type, description, recruiter })
    res.status(201).json({ message: 'Job posted successfully', job })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Delete Job
router.delete('/:id', async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id)
    res.json({ message: 'Job deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router