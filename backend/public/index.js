const express = require("express");

const app = express();
const port = 80;

app.get("/test", (req, res) => { //binding for an endpoint - Req stands for request, Res stands for response
res.send("Hello World!"); // response to the request
});

app.use('/', express.static('public'))

app.listen(port, () => { // listen function activates the web server;
console.log(`Example app listening at
http://localhost:${port}`);
});