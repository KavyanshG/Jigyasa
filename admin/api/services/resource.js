const Resource = require("../models/resource.js")
const { addResourceToItem } = require("./item.js")

const createResource = async function (resourceData) {
    const resourceDoc = resourceData.link
    const itemId = resourceData.itemId

    const resource = new Resource(resourceDoc)
    const savedResource = await resource.save()
    await addResourceToItem(itemId, savedResource._id)
    return savedResource
}

module.exports = {
    createResource
}
