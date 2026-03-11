const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();


app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/users', require('./server/routes/api/users'));
app.use('/api/auth', require('./server/routes/api/auth'));
app.use('/api/profile', require('./server/routes/api/profile'));
app.use('/api/posts', require('./server/routes/api/posts'));
app.use('/api/notes', require('./server/routes/api/notes'));

app.get('/notes-ui', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'notes.html'));
});

const PORT = process.env.PORT || 5025;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
  
});
