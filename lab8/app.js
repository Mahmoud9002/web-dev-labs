const ex = require('express');
const app = ex();
app.use(ex.json());


const books = [{
    title: "SpiderMan",
    id: 1,
    author: "Me",
    year: 2006,
    available: true
},
{
    title: "SpiderMan2",
    id: 2,
    author: "Mahmoud",
    year: 2006,
    available: true
},
{
    title: "SpiderMan3",
    id: 3,
    author: "Me",
    year: 2006,
    available: true
}];

app.get('/books', (req, res) => {
    res.json(books);
    })

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if(book){
        res.json(book);
        
    }
    else{ res.send("404")}
    });



app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).send("Title and author are required");
    }
    const newBook = {
        id: books.length >= 1? books[books.length - 1].id + 1 : 1,
        title: title,
        author: author,
        year: 2026,
        available: true
    };
    books.push(newBook);
    });

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id == req.params.id);
    if(index != -1){
    books.splice(index,1);
    }
    else{res.send("Book not found");}
    });


app.listen(5000, ()=>{console.log("server listening on port 5000")});