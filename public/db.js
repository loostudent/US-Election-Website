import mysql from "mysql";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "uselections",
  timezone: "utc+0",
});

connection.connect(function (err) {
  if (err) throw err;
  console.log(`Successfully connected to MySQL database uselections`);
});

const db = {
  getStates(callback) {
    connection.query("SELECT * FROM states", function (err, rows) {
      if (err) return callback(err, null);
      callback(null, rows);
    });
  },

  getCapitals(callback) {
    connection.query("SELECT capital FROM states", function (err, rows) {
      if (err) return callback(err, null);
      callback(null, rows);
    });
  },

  getUserCredentials(callback) {
    connection.query("SELECT * from users", function (err, rows) {
      if (err) return callback(err, null);
      callback(null, rows);
    });
  },

  getCandidates(callback) {
    connection.query(
      "SELECT DISTINCT candidate_name, candidate_party FROM pres_votes",
      function (err, rows) {
        if (err) return callback(err, null);
        callback(null, rows);
      }
    );
  },

  

  getResultsByYearPage(year, callback) {
    connection.query(
      `SELECT 
    s.name AS state_name, 
    s.abbr AS state_abbr, 
    s.ev, 
    SUM(CASE WHEN p.candidate_name = 'Kamala Harris' THEN p.votes ELSE 0 END) AS candidate1_votes, 
    SUM(CASE WHEN p.candidate_name = 'Donald Trump' THEN p.votes ELSE 0 END) AS candidate2_votes, 
    SUM(p.votes) AS total_votes
FROM pres_votes p
JOIN states s ON p.state_name = s.name
WHERE p.year = ?
GROUP BY s.name, s.abbr, s.ev
ORDER BY s.name;
`
,
      [year],
      function (err, rows) {
        if (err) return callback(err, null);
        callback(null, rows);
      }
    );
  },

  getResultsByYear(year, callback) {
    connection.query(
      `SELECT 
          year, 
          state_name, 
          state_abbr, 
          candidate_name, 
          candidate_party, 
          votes
       FROM pres_votes 
       WHERE year = ?
       ORDER BY state_name, candidate_name`,
      [year],
      function (err, rows) {
        if (err) return callback(err, null);
        callback(null, rows);
      }
    );
  }
  
};





export default db;
