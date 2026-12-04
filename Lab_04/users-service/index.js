const express = require('express');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Sequelize, DataTypes } = require('sequelize');
const { JWT_SECRET } = require('../common/auth');

const PORT = process.env.PORT || 3003;

const sequelize = new Sequelize({
	dialect: 'sqlite',
	storage: path.join(__dirname, 'users.db'),
	logging: false,
});

const User = sequelize.define('User', {
	id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
	email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
	password: { type: DataTypes.STRING, allowNull: false }, // hash bcrypt
}, { tableName: 'users', timestamps: false });

const app = express();
app.use(express.json());

// POST /api/register – rejestracja
app.post('/api/register', async (req, res) => {
	const { email, password } = req.body;
	if (!email || !password) return res.status(400).json({ error: 'Wymagane pola: email, password' });

	if (await User.findOne({ where: { email } })) {
		return res.status(409).json({ error: 'Użytkownik o tym emailu już istnieje' });
	}
	try {
		const hash = await bcrypt.hash(password, 10);
		const user = await User.create({ email, password: hash });
		res.status(201).json({ id: user.id });
	} catch (err) {
		res.status(400).json({ error: 'Nieprawidłowy email' });
	}
});

// POST /api/login – logowanie, zwraca JWT
app.post('/api/login', async (req, res) => {
	const { email, password } = req.body;
	if (!email || !password) return res.status(400).json({ error: 'Wymagane pola: email, password' });

	const user = await User.findOne({ where: { email } });
	if (!user || !(await bcrypt.compare(password, user.password))) {
		return res.status(401).json({ error: 'Nieprawidłowy email lub hasło' });
	}
	const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
	res.json({ token });
});

sequelize.sync().then(() => {
	app.listen(PORT, () => console.log(`Users service działa na http://localhost:${PORT}`));
});
