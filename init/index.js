require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const DB_URL = process.env.ATLASDB_URL;

async function main() {
    await mongoose.connect(DB_URL);
    console.log("Connected to Atlas DB");
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: new mongoose.Types.ObjectId("69c2dc155a7c0c1d7a7f000d")
    }));
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
};

main()
    .then(() => initDB())
    .catch(err => console.log(err));