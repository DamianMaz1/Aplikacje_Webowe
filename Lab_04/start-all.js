// Uruchamia wszystkie trzy serwisy jednym poleceniem: npm start
const { spawn } = require('child_process');
for (const s of ['books-service', 'orders-service', 'users-service']) {
	spawn(process.execPath, [`${s}/index.js`], { stdio: 'inherit' });
}
