const express = require('express');

const app = express();

// Middleware example
// Middles are supposed to be positioned before the routes
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
})

app.use(express.json());

app.get('/', (request, response) => {
    response.send('Welcome to my API');

})

app.get('/about', (req, res) => {
    res.send('This is the about page')
})

app.get('/profile', (req, res) => {
    res.send('This is the profile page')
})

app.get('/users/:id', (req, res) => {
    const userID = req.params.id;
    res.send(`User ID: ${userID}`);
})

app.get('/search', (req, res) => {
    const query = req.query.keyword;
    res.send(`Search keyword: ${query}`);
})

// JSON Responses
app.get('/api/users', (req, res) => {
    const users = [
        {id: 1, name: 'Alice'},
        {id: 2, name: 'Bob'},
        {id: 3, name: 'Charlie'}
    ];
    res.json(users);
});



// POST http method
app.post('/api/users', (req, res) => {
    const newUser = req.body;
    console.log('Received user data:', newUser);
    res.status(201).json({
        message: 'User created succfully',
        user: newUser
    })

})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})

