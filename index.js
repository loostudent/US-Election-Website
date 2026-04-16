import express from "express";
import cors from "cors";
import db from "./public/db.js";

const app = express();


app.use(cors());
app.use(express.json());


app.get("/states", (req, res) => {
  db.getStates((err, results) => {
    if (err) {
      res.status(500).json({ error: "Error fetching states" });
    } else {
      res.json(results);
    }
  });
});

app.get("/candidates", (req, res) => {
  db.getCandidates((err, results) => {
    if (err) {
      res.status(500).json({ error: "Error fetching candidates" });
    } else {
      res.json(results);
    }
  });
});


app.get("/capital", (req, res) => {
  db.getCapitals((err, results) => {
    if (err) {
      res.status(500).json({ error: "Error fetching candidates" });
    } else {
      res.json(results);
    }
  });
});


app.get("/results/:year", (req, res) => {
  const year = req.params.year;
  db.getResultsByYear(year, (err, results) => {
    if (err) {
      res.status(500).json({ error: "Error fetching results" });
    } else {
      res.json(results);
    }
  });
});


app.get("/result_page/:year", (req, res) => {
  const year = req.params.year;
  db.getResultsByYearPage(year, (err, results) => {
    if (err) {
      res.status(500).json({ error: "Error fetching results" });
    } else {
      res.json(results);
    }
  });
});

app.get("/userdetail", (req, res) => {
  db.getUserCredentials((err, detail) => {
    if (err) {
      res.status(500).json({ error: "Error fetching user detail" });
    } else {
      res.json(detail);
    }
  }
)
})
  

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
