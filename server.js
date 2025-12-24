const express = require('express');
const app = express();
const PORT = 8000;

const db = require('./db');
const Person = require('./models/person');
const menu = require('./models/menu');

// middleware
app.use(express.json());

// home route
app.get('/', (req, res) => {
    res.send("hello welcome to my channel");
});

// ================= MENU ROUTES =================

// add menu


// get all menu


// get menu by taste


// ================= PERSON ROUTES =================

const personRouter = require('./routes/personRoutes');
app.use('/person', personRouter);


const menuitemRouter = require('./routes/menuitemRoutes')
app.use('/menu',menuitemRouter);

// server start
app.listen(PORT, () => {
    console.log(`app listening on ${PORT}`);
});
