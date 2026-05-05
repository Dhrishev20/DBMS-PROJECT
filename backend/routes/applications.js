const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');

// Apply for an internship
router.post('/apply', applicationController.applyForInternship);

// Get applications submitted by a specific student
router.get('/student/:studentId', applicationController.getStudentApplications);

// Get applicants for a specific internship
router.get('/internship/:internshipId', applicationController.getInternshipApplicants);

// Update application status
router.put('/:applicationId/status', applicationController.updateApplicationStatus);

module.exports = router;
