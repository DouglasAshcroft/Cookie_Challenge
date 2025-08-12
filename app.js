const express = require("express");
const app = express();
const port = 8080;

app.use(cookieParser());

app.get("/", (req, res) => res.send("Hello World!"));

app.get("/login", (req, res) => {
  const name = (req.query.name || "").trim();
  if (!name) {
    return res.status(400).json({ error: "Provide a name via ?name=YourName" });
  }

  res.cookie("name", name, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
  });

  return res.json({ message: `Logged in as ${name}` });
});

app.get("/hello", (req, res) => {
  const name = req.cookies?.name;
  if (!name) {
    return res
      .status(401)
      .json({ message: "No session. Visit /login?name=YourName first." });
  }
  return res.json({ message: `Welcome ${name}!` });
});

app.listen(port, () =>
  console.log(`Example app listening at http://localhost:${port}`)
);
