// const http = require("http");
// const server = http.createServer((req,res)=>{
//     res.writeHead(200);
//     res.end("hello world");
// });
// server.listen(3000,()=>{
//     console.log("server is running");
// })
//router
// const http = require("http");
// const server = http.createServer((req,res)=>{
//     if(req.url === "/"){
//           res.writeHead(200);
//     res.end("home world");
//     }
//     else if(req.url === "/about"){
//           res.writeHead(200);
//     res.end("about world");
//     }
//     else if(req.url === "contact"){
//           res.writeHead(200);
//     res.end("contact world");
//     }
//     else{
//           res.writeHead(200);
//     res.end("else world");
//     }
  
// });
// server.listen(3000,()=>{
//     console.log("server is running on port 3000");
// })
//html content
// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/html" });

//   res.write("<h1>Hello sahiba</h1>");
//   res.end();
// });

// server.listen(3000, () => {
//   console.log("Server is running on port 3000");
// });
//html file show

// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {

//   fs.readFile("hellow.html", (err, data) => {

//     res.writeHead(200, { "Content-Type": "text/html" });

//     res.write(data);

//     res.end();

//   });

// });

// server.listen(3000, () => {
//   console.log("Server is running on port 3000");
// });

const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

  fs.readFile("hellow.html", "utf-8", (err, data) => {

    let name = "Sahiba";
    let age = 23;

    let result = data.replace("{{name}}", name);
    result = result.replace("{{age}}", age);

    res.writeHead(200, { "Content-Type": "text/html" });

    res.write(result);

    res.end();

  });

});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});




