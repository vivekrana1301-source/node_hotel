const express = require('express');
const app = express();
require('dotenv').config();
const PORT = process.env.PORT;
const db = require('./db');
const Person = require('./models/person');
const menu = require('./models/menu');
// middleware
app.use(express.json());

// home route
app.get('/', (req, res) => {
    res.send("hello welcome to my channel");
});

// ================= PERSON ROUTES =================

const personRouter = require('./routes/personRoutes');
app.use('/person', personRouter);

const menuitemRouter = require('./routes/menuitemRoutes')
app.use('/menu',menuitemRouter);

// server start
app.listen(PORT, () => {
    console.log(`app listening on ${PORT}`);
});
