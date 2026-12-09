const axios = require('axios');
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", function (req, res) {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    if (isValid(username)) {
        return res.status(409).json({
            message: "Username already exists"
        });
    }

    users.push({ username, password });

    return res.status(201).json({
        message: "User successfully registered"
    });
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    return res.status(200).send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn]);
    }

    return res.status(404).json({
        message: "Book not found"
    });
});
  
// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;

    const result = Object.keys(books)
        .filter(key => books[key].author === author)
        .map(key => books[key]);

    return res.status(200).json(result);
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;

    const result = Object.keys(books)
        .filter(key => books[key].title === title)
        .map(key => books[key]);

    return res.status(200).json(result);
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
        const isbn = req.params.isbn;
    
        if (!books[isbn]) {
            return res.status(404).json({
                message: "Book not found"
            });
        }
    
        const reviews = books[isbn].reviews;
    
        if (Object.keys(reviews).length === 0) {
            return res.status(200).json({
                message: "No reviews found for this book."
            });
        }
    
        
  return res.status(300).json({message: "Yet to be implemented"});
});
async function getAllBooks() {
    const response = await axios.get('http://localhost:5000/');
    return response.data;
}
async function getBooksByISBN(isbn) {
    const response = await axios.get(
        `http://localhost:5000/isbn/${isbn}`
    );
    return response.data;
}
async function getBooksByAuthor(author) {
    const response = await axios.get(
        `http://localhost:5000/author/${encodeURIComponent(author)}`
    );
    return response.data;
}
async function getBooksByTitle(title) {
    const response = await axios.get(
        `http://localhost:5000/title/${encodeURIComponent(title)}`
    );
    return response.data;
}
module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBooksByISBN = getBooksByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
