const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // your MySQL username
  password: 'soumadipta',  // your MySQL password
  database: 'testdb'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL connected...');
});

app.post('/users/:id', (req, res) => {
  const { id } = req.params;
if (id==='1') {
    const {brand, car} = req.body;
  if (brand) {
    if (!car) {
        db.query('SELECT * FROM cars WHERE brand = ?', [brand], (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results);
        });
    }else{
        db.query('SELECT * FROM cars WHERE brand = ? AND car = ?', [brand, car], (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results);
      });
    }
  }else{
    db.query('SELECT * FROM cars', (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results);
    });
  }
}

    if(id==='2'){
        const {car_id} = req.body
        db.query('SELECT * FROM comments where car_id= ? ',[Number(car_id)], (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results);
        });
    }

    if(id==='3'){
        const {username,comment,car_id_fetch} = req.body;
        db.query('INSERT INTO comments(username, com, car_id) values (?,?,?)',[username,comment,Number(car_id_fetch)], (err,results)=>{
            if (err) res.status(500).send(err);
            res.send({username,comment})
        })
    }

  /*const { name, email } = req.body;
  db.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ id: result.insertId, name, email });
  });*/
});

app.get('/users', (req, res) => {

  db.query('SELECT * FROM comments', (err, results) => {
    if (err) return res.status(500).send(err);
    res.send(results);
  });
});

app.put('/users/edit/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  db.query('UPDATE comments SET username = ?, com = ? WHERE id = ?', [name, email, id], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: 'User updated' });
  });
});

app.delete('/users/delete/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM comments WHERE id = ?', [Number(id)], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: 'User deleted' });
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));