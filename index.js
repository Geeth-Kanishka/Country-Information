const express = require('express');
const AuthController = require('./src/controllers/authController');
const app = express();
const PORT = 3000;

app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
    res.json({ message: 'Welcome' });
    console.log('GET');
});

app.post('/register', AuthController.register);

app.post('/login', AuthController.login);