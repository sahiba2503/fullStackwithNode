


// const fs = require("fs");

// const read = fs.createReadStream("notes.txt");

// read.on("data", (chunk) => {
//     console.log("Read data:", chunk.toString());
// });

// read.on("end", () => {
//     console.log("Reading completed");
// });

// read.on("error", (err) => {
//     console.log(err.message);
// });

fetch("http://localhost:3000", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Sahiba",
        age: 24
    })
})
.then((res) => res.text())
.then((data) => {
    console.log(data);
});




const http = require("http");

const server = http.createServer((req, res) => {

    if (req.method === "POST") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            console.log(body);

            res.end("Data received successfully");
        });

    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
