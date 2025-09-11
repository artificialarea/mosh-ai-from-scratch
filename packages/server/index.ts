import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Create an Express application
// https://expressjs.com/en/starter/hello-world.html
const app = express();
const port = process.env.PORT || 3000;

// Routing: 
// https://expressjs.com/en/guide/routing.html
// https://expressjs.com/en/starter/basic-routing.html

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!!!!');
});

app.get('/api/hello', (req: Request, res: Response) => {
    res.json({ message: 'Hello from the API!' });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});