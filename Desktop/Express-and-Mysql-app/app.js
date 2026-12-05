
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;
const db = mysql.createConnection({
	host: process.env.DB_HOST,
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME || 'cart_db',
	ssl: false,
	allowPublicKeyRetrieval: true
});

db.connect((err) => {
	if(err) {
		console.log(`Database Connection failed: `, err.message);
		process.exit(1);
	}
	console.log(`Connected to Database: ${process.env.DB_NAME || 'cart_db'}`);
});
app.get('/products', (req, res) => {
	db.query('Select * from products', (err, results) =>
	{
		if(err) return res.status(500).json({ error: err.message});
		res.json(results);
	
	});
});


app.get('/users' , (req, res) => {
	db.query('SELECT * FROM users', (err, results) => {
		if(err) return res.status(500).json({ error: err.message });
		res.json(results);
	});
});
app.get('/orders', (req, res) => {
	const sql = `
		SELECT o.order_id,
		u.name as Counter_name,
		p.name  AS Product_name, 
		o.quantity, 
		(o.quantity * p.price) AS total_price, 
		o.order_date from orders o JOIN users u ON o.user_id=u.user_id
		JOIN products p ON o.product_id = p.product_id `;
		db.query(sql, (err, results) => {
			if(err) return res.status(500).json({ error: err.message });
			res.json(results);
	});		
});

app.listen(PORT, () => {
	console.log(`Cart.com Api Server Running on http://localhost:${PORT}`);
});



