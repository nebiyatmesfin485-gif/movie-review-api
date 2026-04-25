const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'movies.json');

// Create JSON file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '[]', 'utf8');
}

function readMovies() {
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data || '[]');
}

function writeMovies(movies) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(movies, null, 2), 'utf8');
}

function sendResponse(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const urlParts = req.url.split('/').filter(Boolean);
  const resource = urlParts[0];
  const id = parseInt(urlParts[1]);

  if (resource !== 'movies') {
    return sendResponse(res, 404, { message: 'Route not found' });
  }

  // GET /movies
  if (req.method === 'GET' && urlParts.length === 1) {
    const movies = readMovies();
    return sendResponse(res, 200, movies);
  }

  // GET /movies/:id
  if (req.method === 'GET' && urlParts.length === 2) {
    const movies = readMovies();
    const movie = movies.find(m => m.id === id);

    if (!movie) {
      return sendResponse(res, 404, { message: 'Movie not found' });
    }

    return sendResponse(res, 200, movie);
  }

  // POST /movies
  if (req.method === 'POST' && urlParts.length === 1) {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const movies = readMovies();
      const newMovie = JSON.parse(body);

      newMovie.id = movies.length > 0
        ? Math.max(...movies.map(m => m.id)) + 1
        : 1;

      movies.push(newMovie);
      writeMovies(movies);

      sendResponse(res, 201, {
        message: 'Movie added successfully',
        movie: newMovie
      });
    });

    return;
  }

  // PUT /movies/:id
  if (req.method === 'PUT' && urlParts.length === 2) {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const movies = readMovies();
      const index = movies.findIndex(m => m.id === id);

      if (index === -1) {
        return sendResponse(res, 404, { message: 'Movie not found' });
      }

      const updatedMovie = { ...movies[index], ...JSON.parse(body), id };
      movies[index] = updatedMovie;
      writeMovies(movies);

      sendResponse(res, 200, {
        message: 'Movie updated successfully',
        movie: updatedMovie
      });
    });

    return;
  }

  // DELETE /movies/:id
  if (req.method === 'DELETE' && urlParts.length === 2) {
    const movies = readMovies();
    const index = movies.findIndex(m => m.id === id);

    if (index === -1) {
      return sendResponse(res, 404, { message: 'Movie not found' });
    }

    const deletedMovie = movies.splice(index, 1);
    writeMovies(movies);

    return sendResponse(res, 200, {
      message: 'Movie deleted successfully',
      movie: deletedMovie[0]
    });
  }

  sendResponse(res, 405, { message: 'Method not allowed' });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
