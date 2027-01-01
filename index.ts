import express, {Express, Request, Response} from 'express';
import { pool } from './db';
import version from './version.json'

// import { config } from 'dotenv'; config();
// import { createServer } from 'https';
// import fs from 'fs';

const PORT = Number(process.env.PORT ) || 3000
// const PORT = 3000

export const app:Express = express()

app.use(express.json())

// const server = createServer({
//   cert: fs.readFileSync("./cert/keme.local.pem"),
//   key: fs.readFileSync("./cert/keme.local-key.pem")
// }, app)

 const html = (version: string, codename: string) => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>App version</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          backgroundx: linear-gradient(135deg, #0f172a, #1e1b4b, #312e81);
          background: linear-gradient(160deg, #0f172a, #1e1b4b 55%, #020617);
          color: #fff;
          font-family: Arial, sans-serif;
        }
          .version-container {
            text-align: center;
        }

          .version-label {
            font-size: 0.75rem;
            font-weight: 600;
            letter-spacing: 4px;
            color: #94a3b8;
            margin-bottom: 12px;
        }

        h1 {
          font-size: clamp(2rem, 6vw, 4rem);
          font-weight: 800;
          letter-spacing: 2px;
          background: linear-gradient(90deg, #38bdf8, #a78bfa, #f472b6);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      </style>
    </head>
    <body>
      <div class="version-container">
        <p class="version-label">CODE NAME</p>
        <h1>${codename}</h1>
        <p class="version-label" style="margin-top: 8px;">BUILD ${version}</p>
      </div>
    </body>
    </html>
  `
 
app.get('/', (req: Request, res: Response) => {
    // res.json({
    //   status: "all good 👍",
    //   version: "Lunar falcon" // next: Savage:Comet https://chatgpt.com/c/6aaae750-105c-83ea-b15a-bb6203c8615d
    // })

    res.send(html(version.version, version.codename))
})

app.post('/users', async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, email, password]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to insert user' });
  }
})

app.get('/users', async (req: Request, res: Response) => {

    try {
        const results = await pool.query(`
            SELECT * FROM users
        `)
        res.json(results.rows)
    }
    catch(error) {
        console.log(error)
    }

})

// server.listen(PORT, "0.0.0.0", () => console.log('App started on port', PORT))
app.listen(PORT, "0.0.0.0", () => console.log('App started on port', PORT))