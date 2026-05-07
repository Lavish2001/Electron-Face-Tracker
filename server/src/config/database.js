const mongooose = require('mongoose');
const { MONGO_USERNAME, MONGO_PASSWORD, MONGO_CLUSTER, MONGO_DATABASE } = getConfig();

let connectDB = async () => {
    try {
        let MONGN_URI = `mongodb+srv://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_CLUSTER}/${MONGO_DATABASE}`;
        await mongooose.connect(MONGN_URI);
        console.log("Connected To MongoDB Successfully");
    } catch (error) {
        console.log('MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;