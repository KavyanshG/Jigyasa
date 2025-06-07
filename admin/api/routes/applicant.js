const express = require("express")
const { createApplicant } = require("../controller/applicant.js")

const ApplicantRoutes = express()

GroupRoutes.post('/create', createApplicant)

module.exports = {
    ApplicantRoutes
}
