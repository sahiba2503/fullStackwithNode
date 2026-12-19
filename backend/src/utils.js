exports.logger = (request, response, next) => {
  console.log({ body: request.body });
  
  next();
};
exports.expressjson = (request, response, next) => {
  let data = "";
  request.on("data", (chunk) => {
    data = data + chunk;
  });
  request.on("end", () => {
    console.log({ data });
    const response = JSON.parse(data);
    request.body = response;
    next();
  });
};