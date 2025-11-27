const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // optional if you put HTML in public folder

let queue = [];
let members = {};

app.post('/add', (req, res) => {
    const { name, mobile, song } = req.body;
    if (!name || !song) return res.status(400).send({ error: 'Name & Song required' });

    if (!members[mobile]) members[mobile] = name;

    const memberSongs = queue.filter(item => item.mobile === mobile);
    if (memberSongs.length >= 2) return res.status(400).send({ error: 'Max 2 songs per member' });

    queue.push({ name: members[mobile], mobile, song });
    res.send({ message: 'Song added', queue });
});

app.get('/queue', (req, res) => {
    res.send(queue);
});

app.post('/next', (req, res) => {
    queue.shift();
    res.send(queue);
});

app.listen(PORT, () => console.log(`BOG GYM server running on port ${PORT}`));
