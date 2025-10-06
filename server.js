import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;

// Resolve __dirname when using ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets from /public (styles, images, scripts)
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  // Pass an array so templates that call .map() will work.
  // This is also a common data shape for lists of items.
  const obj = [ 
    {name: 'Rudra', age: 19, city: 'Berhampur', profession: 'student'},
    { name: 'John Doe', age: 30, city: 'New York', profession: 'developer' },
    { name: 'Jane Doe', age: 25, city: 'Los Angeles', profession: 'designer' },
    { name: 'Jim Beam', age: 35, city: 'Chicago', profession: 'manager' },
    { name: 'Jack Daniels', age: 40, city: 'Houston', profession: 'analyst' },
    { name: 'Jill Valentine', age: 28, city: 'Phoenix', profession: 'artist' },
    { name: 'Jake Muller', age: 32, city: 'Philadelphia', profession: 'mercenary' },
    { name: 'Ada Wong', age: 29, city: 'San Antonio', profession: 'spy' },
    { name: 'Leon Kennedy', age: 33, city: 'San Diego', profession: 'agent' }
  ];
  return res.render('index', { obj });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
