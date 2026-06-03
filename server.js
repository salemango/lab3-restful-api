const express = require('express');
const app = express();

const PORT = 3000;

// Necessary middleware to read JSON data from requests
app.use(express.json());

// The in-memory data. I wonder if you can link a separate file with this 
let items = [
    { id: 1, name: 'Notebook', description: 'College ruled notebook'  },
    { id: 2, name: 'Pen', description: 'Blue ink pen' },
    { id: 3, name: 'Backpack', description: 'Laptop backpack'}
]

// Test route
app.get('/', (req, res) => {
    res.send('Lab 3 RESTful API is running!');
});

// Get all items
app.get('/items', (req, res) => {
    res.json(items);
});

// Get an item
app.get('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(item => item.id === id );

    if (!item) {
        return res.status(404).json({ message: `Item not found!` });
    }

    res.json(item);
})

// Add an item
app.post('/items', (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({ message: `Name and description are required (bad request) `});
    }

    const newItem = {
        id: items.length ? items[items.length - 1].id + 1 : 1,
        name,
        description
    }

    items.push(newItem);

    res.status(201).json(newItem);
})

// Update an item
app.put('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;

    const item = items.find(item => item.id === id );

    if (!item) {
        return res.status(404).json({ message: 'Item not found! '});
    }

    if (!name || !description) {
        return res.status(400).json({ message: 'Bad request - name and description are required.'})
    }

    item.name = name;
    item.description = description;

    res.json(item);
})

// Delete an item
app.delete('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(item => item.id == id);

    if (index === -1) {
        return res.status(404).json({ message: `Item not found!` });
    }

    const deletedItem = items.splice(index, 1);

    res.json({
        message: 'Item deleted successfully!',
        deleted: deletedItem[0]
    });
})

// Lets you know the app is running in the console
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});