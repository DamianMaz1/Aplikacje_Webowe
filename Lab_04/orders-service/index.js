const express = require('express');
const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');
const { authenticate } = require('../common/auth');

const PORT = process.env.PORT || 3002;
const BOOKS_URL = process.env.BOOKS_URL || 'http://localhost:3001';

const sequelize = new Sequelize({
	dialect: 'sqlite',
	storage: path.join(__dirname, 'orders.db'),
	logging: false,
});

const Order = sequelize.define('Order', {
	id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
	userId: { type: DataTypes.INTEGER, allowNull: false },
	bookId: { type: DataTypes.INTEGER, allowNull: false },
	quantity: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
}, { tableName: 'orders', timestamps: false });

// Sprawdzenie istnienia książki przez REST API serwisu 1 (bez dostępu do jego bazy!)
async function bookExists(bookId) {
	const response = await fetch(`${BOOKS_URL}/api/books/${bookId}`);
	if (response.status === 404) return false;
	if (!response.ok) throw new Error(`Books service zwrócił ${response.status}`);
	return true;
}

const app = express();
app.use(express.json());

// GET /api/orders/:userId – zamówienia użytkownika
app.get('/api/orders/:userId', async (req, res) => {
	const orders = await Order.findAll({ where: { userId: req.params.userId } });
	res.json(orders);
});

// POST /api/orders – nowe zamówienie (wymaga JWT)
app.post('/api/orders', authenticate, async (req, res) => {
	const { userId, bookId, quantity } = req.body;
	if (!Number.isInteger(userId) || !Number.isInteger(bookId) || !Number.isInteger(quantity) || quantity < 1) {
		return res.status(400).json({ error: 'Wymagane pola: userId, bookId, quantity (liczby całkowite, quantity >= 1)' });
	}
	try {
		if (!(await bookExists(bookId))) {
			return res.status(404).json({ error: 'Książka o podanym bookId nie istnieje' });
		}
	} catch (err) {
		return res.status(503).json({ error: 'Serwis książek jest niedostępny' });
	}
	const order = await Order.create({ userId, bookId, quantity });
	res.status(201).json({ id: order.id });
});

// DELETE /api/orders/:orderId – usunięcie zamówienia (wymaga JWT)
app.delete('/api/orders/:orderId', authenticate, async (req, res) => {
	const deleted = await Order.destroy({ where: { id: req.params.orderId } });
	if (!deleted) return res.status(404).json({ error: 'Zamówienie nie istnieje' });
	res.json({ message: 'Zamówienie usunięte' });
});

// PATCH /api/orders/:orderId – częściowa aktualizacja (wymaga JWT)
app.patch('/api/orders/:orderId', authenticate, async (req, res) => {
	const order = await Order.findByPk(req.params.orderId);
	if (!order) return res.status(404).json({ error: 'Zamówienie nie istnieje' });

	const { quantity, bookId } = req.body;
	if (quantity !== undefined) {
		if (!Number.isInteger(quantity) || quantity < 1) {
			return res.status(400).json({ error: 'quantity musi być liczbą całkowitą >= 1' });
		}
		order.quantity = quantity;
	}
	if (bookId !== undefined) {
		if (!Number.isInteger(bookId)) return res.status(400).json({ error: 'bookId musi być liczbą całkowitą' });
		try {
			if (!(await bookExists(bookId))) {
				return res.status(404).json({ error: 'Książka o podanym bookId nie istnieje' });
			}
		} catch (err) {
			return res.status(503).json({ error: 'Serwis książek jest niedostępny' });
		}
		order.bookId = bookId;
	}
	await order.save();
	res.json(order);
});

sequelize.sync().then(() => {
	app.listen(PORT, () => console.log(`Orders service działa na http://localhost:${PORT}`));
});
