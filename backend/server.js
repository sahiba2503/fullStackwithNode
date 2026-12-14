


const fs = require("fs");

const read = fs.createReadStream("notes.txt");

read.on("data", (chunk) => {
    console.log("Read data:", chunk.toString());
});

read.on("end", () => {
    console.log("Reading completed");
});

read.on("error", (err) => {
    console.log(err.message);
});





