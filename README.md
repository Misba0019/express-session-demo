# Express Session Demo

A small Node.js + Express project demonstrating basic **session management** with `express-session`.

---

## Key Features

- Tracks user visit count and last visit time.
- Registers a username through query string and stores it in the session.
- Greets the user with stored session data.
- Handles missing session cases gracefully.

---

## Routes & App Flow

- **GET** `/viewcount` – Increments visit count and shows last visit time.
- **GET** `/register?username=<yourname>` – Stores username in the session.
- **GET** `/greet` – Greets the registered user; prompts to register if no session exists.

---

## Technologies Used
- Node.js  
- Express.js  
- express-session 

---

## Getting Started

1. Install Dependencies
```bash
npm install
```

2. Start the Server
```bash
node index.js
```

3. Open `http://localhost:3000/viewcount` in your browser.

---

## Learning Outcomes

- Configure and use `express-session`.
- Manage user state across requests.
- Implement simple error handling in session-based routes.

---

## License

This project is licensed under MIT LICENSE - see the [LICENSE](LICENSE) file for details.