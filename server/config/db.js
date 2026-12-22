import { Pool } from 'pg'
import dotenv from 'dotenv'
dotenv.config()

const pool = new Pool({
    host: process.env.DBHOST,
    user: process.env.DBUSER,
    password: process.env.DBPASSWORD,
    database: process.env.DBDATABASE
})

try {
    const client = await pool.connect()
    console.log('Connected to PostgreSQL')
    client.release()
} catch (err) {
    console.error('Connection error', err.stack)
}

export default pool