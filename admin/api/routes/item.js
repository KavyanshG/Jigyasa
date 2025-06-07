const express = require("express")
const { addResourceToItem } = require("../services/item.js")

const ItemRoutes = express()

ItemRoutes.post('/addResource', addResourceToItem)

module.exports = {
    ItemRoutes
}

