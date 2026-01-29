import http from "http";

const PORT = 3000;

const server = http.createServer((req, res) => {

  // HOME PAGE
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h1>Welcome to our page!! 🌟</h1>
      <a href="/register">Register yourself</a>
    `);
  }

  // REGISTER PAGE (FORM)
  else if (req.url === "/register" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <html>
        <head><title>Register Page</title></head>
        <body>
          <h1>Registration Form</h1>
          <form action="/userInfo" method="POST">
            <div>
              <label>User Name:</label>
              <input type="text" name="userName" />
            </div><br>
            <div>
              <label>Description:</label>
              <input type="text" name="description" />
            </div><br>
            <button type="submit">Submit</button>
          </form>
        </body>
      </html>
    `);
  }

  // HANDLE FORM DATA
  else if (req.url === "/userInfo" && req.method === "POST") {

    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      console.log(body); // userName=atul&description=hello

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(`
        <h1>Form submitted successfully 🎉</h1>
        <p>Your data: ${body}</p>
        <a href="/">Go back</a>
      `);
    });
  }

  // 404 PAGE
  else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 - Page not found ❌</h1>");
  }

});











server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT} 🚀`);
});
