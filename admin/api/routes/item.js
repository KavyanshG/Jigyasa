const express = require("express")
const { addResourceToItemController } = require("../controller/item.js")

const ItemRoutes = express()

ItemRoutes.post('/addResource', addResourceToItemController)

module.exports = {
    ItemRoutes
}

