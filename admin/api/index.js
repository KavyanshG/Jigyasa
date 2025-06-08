const express = require("express")
const { connectToDatabase } = require("./db.js")
const { ApplicantRoutes } = require("./routes/applicant.js")
const { SchoolRoutes } = require("./routes/school.js")
const { ItemRoutes } = require("./routes/item.js")
const { SyllabusRoutes } = require("./routes/syllabus.js")
const { ScheduleRoutes } = require("./routes/schedule.js")
const cors = require('cors')
const app = express()

const PORT = 4000
connectToDatabase()

app.use(cors())

app.use(express.json())
app.use('/applicant', ApplicantRoutes)
app.use('/school', SchoolRoutes)
app.use('/item', ItemRoutes)
app.use('/syllabus', SyllabusRoutes)
app.use('/schedule', ScheduleRoutes)

app.get("/", (req, res) => {
    res.send("Working backend")
})

app.listen(PORT)
