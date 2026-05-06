const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

router.get('/', async (req, res) => {
    const books = await Book.find();
    res.render('index', { books });
});

router.get('/new', (req, res) => {
    res.render('create');
});

router.post('/', async (req, res) => {
    await Book.create(req.body);
    res.redirect('/books');
});

router.get('/edit/:id', async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.render('edit', { book });
});

router.post('/update/:id', async (req, res) => {
    await Book.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/books');
});

router.get('/delete/:id', async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/books');
});

module.exports = router;
