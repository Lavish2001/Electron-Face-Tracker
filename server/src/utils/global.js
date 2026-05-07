const path = require("path");

global.baseDir = () => {
    return path.join(__dirname, "../../");
};

global.baseFile = (filename) => {
    return baseDir() + filename;
};

global.getConfig = (name) => {
    if(!name) return require(baseFile("src/config/app"));
    return require(baseFile(`src/config/${name}`));
};

global.model = () => {
    return require(baseFile("src/models"))
};

global.controller = (c) => {
    return require(baseFile(`src/controllers/${c}`))
};

global.helper = (name) => {
    if(!name) return require(baseFile("src/utils"));
    if(name === "global") return false;
    return require(baseFile(`src/utils/${name}`));
};

global.middleware = (name) => {
    return require(baseFile(`src/middlewares/${name}`));
};