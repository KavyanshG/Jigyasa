const express = require("express")
const { createApplicant, getAllApplicants, getApplicantByEmail, acceptApplicantController } = require("../controller/applicant.js")

const ApplicantRoutes = express()

ApplicantRoutes.get('/all', getAllApplicants)
ApplicantRoutes.get('/', getApplicantByEmail)
ApplicantRoutes.post('/create', createApplicant)
ApplicantRoutes.post('/accept', acceptApplicantController)

module.exports = {
    ApplicantRoutes
}
