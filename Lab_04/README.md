# Lab 4 – Mikroserwisy w Node.js (Express + Sequelize + SQLite + JWT)

Księgarnia internetowa złożona z trzech niezależnych serwisów:

| Serwis | Port | Folder | Baza |
|---|---|---|---|
| Książki | 3001 | `books-service/` | `books.db` |
| Zamówienia | 3002 | `orders-service/` | `orders.db` |
| Użytkownicy | 3003 | `users-service/` | `users.db` |

Każdy serwis ma własną bazę SQLite (tworzoną automatycznie przez `sequelize.sync()`).
Serwis zamówień sprawdza istnienie książki **przez REST API** serwisu książek (`GET /api/books/:id`), a nie przez jego bazę.
Wspólny middleware JWT jest w `common/auth.js`; hasła są hashowane bcryptem.

## Uruchomienie

```bash
npm install
npm start            # wszystkie 3 serwisy naraz
```

albo każdy osobno (w trzech terminalach):

```bash
npm run start:books
npm run start:orders
npm run start:users
```

## Testowanie

- **Postman**: zaimportuj `lab4.postman_collection.json`. Najpierw *Register*, potem *Login* – token zapisze się sam w zmiennej kolekcji `{{token}}`.
- **VS Code REST Client**: otwórz `collection.http`, wykonaj *Rejestracja* i *Logowanie*, potem resztę (token pobierany automatycznie z odpowiedzi logowania).

## Endpointy

| Metoda | Endpoint | JWT |
|---|---|---|
| GET | `/api/books` | – |
| GET | `/api/books/:bookId` | – |
| POST | `/api/books` | ✔ |
| DELETE | `/api/books/:bookId` | ✔ |
| GET | `/api/orders/:userId` | – |
| POST | `/api/orders` | ✔ |
| PATCH | `/api/orders/:orderId` | ✔ |
| DELETE | `/api/orders/:orderId` | ✔ |
| POST | `/api/register` | – |
| POST | `/api/login` | – (zwraca token) |

Kody odpowiedzi: 200 OK, 201 Created, 400 złe dane, 401 brak/zły token lub złe hasło, 404 nie znaleziono, 409 email zajęty, 503 serwis książek niedostępny.
