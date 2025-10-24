//MODUL 2 server.js 
import express from "express";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Halo dari Server!");
});

app.get('/geometri', (req, res) => {
  const { shape, data } = req.body;

  res.send(
    `anda berhasil membuat tugas dengan shape ${shape} dan data ${data}`
  );
});

app.listen(3000, () => console.log("Server berjalan di http://localhost:3000"));




