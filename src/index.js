import { Hono } from 'hono'
import { sql } from 'bun'

const app = new Hono()

app.get('/', async (c) => {
  try {
    const [row] = await sql`SELECT COUNT(*) AS n FROM sales`
    return c.text(`Connected to Neon. Rows in sales: ${row.n}`)
  } catch (error) {
    console.error(error)
    return c.text('Database connection failed', 500)
  }
})

export default app