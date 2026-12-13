
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {

//   fs.readFile("hellow.html", "utf-8", (err, data) => {

//     let name = "Sahiba";  
//     let result = data.replace("{{name}}", name);
   
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.write(result);
//     res.end();

//   });
// });

// server.listen(3000, () => {
//   console.log("Server is running on port 3000");
// });
/////////////////////


// const fs = require("fs");

// const read = fs.createReadStream("demo.txt");

// read.on("data", (chunk) => {
//    console.log(chunk.toString());
   
// });

// read.on("end", () => {
//     console.log("Reading completed");
// });

const fs = require("fs");

const write = fs.createWriteStream("ddemo.txt");

write.write("Hello everyone!\n");
write.write("Welcome to Node.js.");

write.end();

write.on("finish", () => {
    console.log("Writing completed");
});

write.on("error", (err) => {
    console.log(err.message);
});







