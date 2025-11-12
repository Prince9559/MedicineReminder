const db = require("../database");

exports.createUser = (username, email, phone, password, callback) => {
  const sql = `INSERT INTO users (username, email, phone, password) VALUES (?, ?, ?, ?)`;
  db.run(sql, [username, email, phone, password], function (err) {
    callback(err, this.lastID);
  });
};
