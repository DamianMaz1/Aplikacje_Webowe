const express = require('express');
const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');
const { authenticate } = require('../common/auth');

const PORT = process.env.PORT || 3001;

const sequelize = new Sequelize({
	dialect: 'sqlite',
	storage: path.join(__dirname, 'books.db'),
	logging: false,
});

const Book = sequelize.define('Book', {
	id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
	title: { type: DataTypes.STRING, allowNull: false },
	author: { type: DataTypes.STRING, allowNull: false },
	year: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'books', timestamps: false });

const app = express();
app.use(express.json());

// GET /api/books – lista wszystkich książek
app.get('/api/books', async (req, res) => {
	const books = await Book.findAll();
	res.json(books);
});

// GET /api/books/:bookId – jedna książka
app.get('/api/books/:bookId', async (req, res) => {
	const book = await Book.findByPk(req.params.bookId);
	if (!book) return res.status(404).json({ error: 'Książka nie istnieje' });
	res.json(book);
});

// POST /api/books – dodanie książki (wymaga JWT)
app.post('/api/books', authenticate, async (req, res) => {
	const { title, author, year } = req.body;
	if (!title || !author || !Number.isInteger(year)) {
		return res.status(400).json({ error: 'Wymagane pola: title, author, year (liczba całkowita)' });
	}
	const book = await Book.create({ title, author, year });
	res.status(201).json({ id: book.id });
});

// DELETE /api/books/:bookId – usunięcie książki (wymaga JWT)
app.delete('/api/books/:bookId', authenticate, async (req, res) => {
	const deleted = await Book.destroy({ where: { id: req.params.bookId } });
	if (!deleted) return res.status(404).json({ error: 'Książka nie istnieje' });
	res.json({ message: 'Książka usunięta' });
});

sequelize.sync().then(() => {
	app.listen(PORT, () => console.log(`Books service działa na http://localhost:${PORT}`));
});
