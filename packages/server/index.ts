import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

// Routing: 
// https://expressjs.com/en/guide/routing.html
// https://expressjs.com/en/starter/basic-routing.html

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!!!!');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});