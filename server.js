const express = require("express");
const app = express();
app.use(express.json());
const port =8080;
let books = [
  { id: 1, title: "The life of Ram", author: "Ramu" },
  { id: 2, title: "Happiness", author: "Deepu" },
  { id: 3, title: "Happy Ever", author: "someone" }
];
let users = [
  { id: 1, name: "thanu", borrowedBooks: [1] },
  { id: 2, name: "hyma", borrowedBooks: [] }
];
app.get("/books", (req, res) => {
  res.json(books);
});
app.post("/users", (req, res) => {
  const newUser = { id: users.length + 1, name: req.body.name, borrowedBooks: [] };
  users.push(newUser);
  res.status(201).json({ message: "User added successfully", user: newUser });
});

app.post("/borrow", (req, res) => {
  const { userId, bookId } = req.body;
  const user = users.find(u => u.id === userId);
  const book = books.find(b => b.id === bookId);

  if (!user || !book) {
    return res.status(404).json({ message: "User or Book not found" });
  }

  if (user.borrowedBooks.includes(bookId)) {
    return res.status(400).json({ message: "Book already borrowed by this user" });
  }

  user.borrowedBooks.push(bookId);
  res.json({ message: `${user.name} borrowed "${book.title}"` });
});
app.post("/return", (req, res) => {
  const { userId, bookId } = req.body;
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.borrowedBooks = user.borrowedBooks.filter(id => id !== bookId);
  res.json({ message: "Book returned successfully" });
});
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});
app.get("/users/:id/history", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  const borrowed = books.filter(b => user.borrowedBooks.includes(b.id));
  res.json({ user: user.name, borrowedBooks: borrowed });
});

app.listen(port,()=>{
    console.log("server is listening on the port 8080");
})