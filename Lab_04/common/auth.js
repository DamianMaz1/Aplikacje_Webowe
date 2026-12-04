const jwt = require('jsonwebtoken');

// Wspólny sekret dla wszystkich serwisów (w produkcji: zmienna środowiskowa)
const JWT_SECRET = process.env.JWT_SECRET || 'lab4-super-tajny-klucz';

// Middleware sprawdzający nagłówek: Authorization: Bearer <token>
function authenticate(req, res, next) {
	const header = req.headers.authorization || '';
	const [type, token] = header.split(' ');
	if (type !== 'Bearer' || !token) {
		return res.status(401).json({ error: 'Brak tokenu JWT' });
	}
	try {
		req.user = jwt.verify(token, JWT_SECRET);
		next();
	} catch (err) {
		return res.status(401).json({ error: 'Nieprawidłowy lub wygasły token' });
	}
}

module.exports = { JWT_SECRET, authenticate };
