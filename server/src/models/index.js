const fs = require("fs");
const path = require("path");
const basename = path.basename(__filename);

let db = {};

fs.readdirSync(__dirname).filter((file) => {
    return (file.slice(-3) === ".js" && file !== basename)
}).forEach((file) => {
    let model = require(path.join(__dirname, file));
    db[model.modelName] = model;
});

module.exports = db;