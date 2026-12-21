
const http = require("http");

const stu = {
    name: "sahin",
    email: "example",
    password: 1234
};

const data = JSON.stringify(stu);

const option = {
    hostname: "localhost",
    port: 3000,
    path: "/signUp",
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(data)
    }
};

const req = http.request(option, (res) => {

    let responseData = "";

    res.on("data", (chunk) => {
        responseData += chunk;
    });

    res.on("end", () => {
        console.log("Server response:");
        console.log(responseData);
    });

});

req.on("error", (error) => {
    console.log("Error:", error.message);
});

req.write(data);
req.end();
