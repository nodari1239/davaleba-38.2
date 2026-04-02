const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json())

let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald" }
];

// GET /books - აბრუნებს ყველა წიგნს
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id - აბრუნებს კონკრეტულ წიგნს (შეცდომაა!)
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id == req.params.id);

  if (!book) {
    return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
  }
  res.status(200).json(book);
});

// POST /books - ამატებს ახალ წიგნს (დაუსრულებელია და შეცდომაა!)
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  const newBook = {
    id: books.length + 1,
    title,
    author
  };

  // დაასრულეთ ეს ნაწილი...

  res.json(newBook); 
  books.push(newBook);
});

app.listen(PORT, () => {
  console.log(`Books API უსმენს პორტს: ${PORT}`);
});

app.delete("/books/:id", (req, res) => { 
const book = books.find(b => b.id === parseInt(req.params.id))
    if (!book) { 
    return res.status(404).send('Book not found')
}else{
    res.status(200).json("Book deleted")
    const index = books.indexOf(book);
    books.splice(index, 1);
}
    
})